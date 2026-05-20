import argparse

import torch
from datasets import load_dataset
from peft import LoraConfig
from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig, TrainingArguments
from trl import SFTTrainer

from config import SLM_MODEL

def format_example(example):
    return (
        "### Instruction:\nAnswer only JISCE college-domain questions.\n\n"
        f"### Question:\n{example['question']}\n\n"
        f"### Answer:\n{example['answer']}"
    )

def train(dataset_path, output_dir):
    dataset = load_dataset("json", data_files=dataset_path, split="train")
    tokenizer = AutoTokenizer.from_pretrained(SLM_MODEL, trust_remote_code=True)
    tokenizer.pad_token = tokenizer.eos_token
    quant = BitsAndBytesConfig(
        load_in_4bit=True,
        bnb_4bit_quant_type="nf4",
        bnb_4bit_compute_dtype=torch.float16,
        bnb_4bit_use_double_quant=True,
    )
    model = AutoModelForCausalLM.from_pretrained(SLM_MODEL, quantization_config=quant, device_map="auto")
    lora = LoraConfig(
        r=16,
        lora_alpha=32,
        lora_dropout=0.05,
        bias="none",
        task_type="CAUSAL_LM",
        target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    )
    args = TrainingArguments(
        output_dir=output_dir,
        per_device_train_batch_size=1,
        gradient_accumulation_steps=8,
        learning_rate=2e-4,
        num_train_epochs=2,
        logging_steps=10,
        save_strategy="epoch",
        fp16=True,
    )
    trainer = SFTTrainer(
        model=model,
        train_dataset=dataset,
        peft_config=lora,
        formatting_func=format_example,
        args=args,
        tokenizer=tokenizer,
        max_seq_length=1024,
    )
    trainer.train()
    trainer.save_model(output_dir)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", required=True)
    parser.add_argument("--output", default="ai/models/jisce-mistral-qlora")
    args = parser.parse_args()
    train(args.dataset, args.output)
