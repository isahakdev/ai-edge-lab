'use client';
import { useEffect, useMemo, useRef, useState } from 'react';

type Lang = 'en' | 'bn';
const U = (id: string) => `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

const SRC = {
  aiinfo: { name: 'AI.info Daily', date: '30 Dec 2026', url: 'https://ai.info/daily/2026-12-30' },
  all: { name: 'All Advanced AI', date: '30 Dec 2026', url: 'https://alladvancedai.com/blog/ai-news-december-30-2026' },
  kim: { name: 'Kim Kyung-jin AI Daily Briefing', date: '30 Dec 2026', url: 'https://kimkj.com/en/ai-board-en/?mod=document&uid=26535' },
};

type Station = {
  id: string; cat: string; status: 'confirmed' | 'claimed' | 'unreleased' | 'reported';
  img: string; src: keyof typeof SRC;
  title: [string, string]; summary: [string, string]; detail: [string, string];
  facts: [string, string, string, string][];
};

const CATS: [string, string, string][] = [
  ['all', 'All stations', 'সব স্টেশন'],
  ['speech', 'On-Device Speech', 'ডিভাইসেই স্পিচ'],
  ['offline', 'Offline Chat', 'অফলাইন চ্যাট'],
  ['small', 'Small Models', 'ছোট মডেল'],
  ['media', 'Video + Sound', 'ভিডিও + সাউন্ড'],
  ['robots', 'Robots', 'রোবট'],
  ['security', 'Security', 'নিরাপত্তা'],
  ['agents', 'Coding Agents', 'কোডিং এজেন্ট'],
  ['privacy', 'Privacy', 'প্রাইভেসি'],
];

const STATIONS: Station[] = [
  {
    id: 'tinyasr', cat: 'speech', status: 'confirmed', img: U('photo-1590602847861-f357a9332bbc'), src: 'all',
    title: ['Telegram open-sources TinyASR speech recognition', 'টেলিগ্রাম টাইনিএএসআর স্পিচ রিকগনিশন ওপেন-সোর্স করেছে'],
    summary: ['A 30–38 MiB model per language, in 75 languages, that transcribes offline on the device itself — no cloud API cost.', 'প্রতি ভাষায় ৩০–৩৮ MiB মডেল, ৭৫টি ভাষায়, ডিভাইসেই অফলাইনে ট্রান্সক্রাইব করে — ক্লাউড API খরচ নেই।'],
    detail: ['Telegram has open-sourced TinyASR, a compact speech-recognition model. Each language model is only 30–38 MiB in INT4 form and runs on-device on phones, desktops and in the browser through WebAssembly. Because transcription happens locally and offline, there is no per-request cloud API bill — a practical pattern for voice notes, captions and accessibility features.', 'টেলিগ্রাম টাইনিএএসআর নামের ছোট স্পিচ-রিকগনিশন মডেল ওপেন-সোর্স করেছে। প্রতিটি ভাষার মডেল INT4 ফর্মে মাত্র ৩০–৩৮ MiB এবং ফোন, ডেস্কটপ ও ব্রাউজারে WebAssembly দিয়ে ডিভাইসেই চলে। ট্রান্সক্রিপশন লোকালি ও অফলাইনে হওয়ায় প্রতি রিকোয়েস্টে ক্লাউড API বিল নেই — ভয়েস নোট, ক্যাপশন ও অ্যাক্সেসিবিলিটি ফিচারের জন্য এটি কার্যকর ধারা।'],
    facts: [['Size / language', 'প্রতি ভাষায় সাইজ', '30–38 MiB (INT4)', '৩০–৩৮ MiB (INT4)'], ['Languages', 'ভাষা', '75 languages', '৭৫টি ভাষা'], ['Runs on', 'চলে যেখানে', 'Phone, desktop, browser (WebAssembly)', 'ফোন, ডেস্কটপ, ব্রাউজার (WebAssembly)'], ['Cloud cost', 'ক্লাউড খরচ', 'None — offline transcription', 'নেই — অফলাইন ট্রান্সক্রিপশন']],
  },
  {
    id: 'gemini-offline', cat: 'offline', status: 'unreleased', img: U('photo-1511707171634-5f897ff02aa9'), src: 'all',
    title: ['Google testing offline Gemini chat (unreleased)', 'গুগল অফলাইন জেমিনি চ্যাট পরীক্ষা করছে (অপ্রকাশিত)'],
    summary: ['An APK teardown found a downloadable ~2.6 GB Gemma 4 model for offline chat. Not announced, and not triggerable yet.', 'APK টিয়ারডাউনে অফলাইন চ্যাটের জন্য ডাউনলোডযোগ্য ~২.৬ GB Gemma 4 মডেল পাওয়া গেছে। ঘোষিত নয়, এখনো চালু করা যায় না।'],
    detail: ['An Android Authority APK teardown suggests Google is testing offline Gemini chat powered by a downloadable model of about 2.6 GB, identified as Gemma 4. This is not an announced feature and testers could not trigger it yet. The teardown also points to switching between local and cloud models inside one conversation thread — so a chat could continue without a connection and pick up cloud power when back online. Treat this as a signal of direction, not a shipped product.', 'Android Authority-র APK টিয়ারডাউন অনুযায়ী গুগল প্রায় ২.৬ GB ডাউনলোডযোগ্য মডেল (Gemma 4 হিসেবে চিহ্নিত) দিয়ে অফলাইন জেমিনি চ্যাট পরীক্ষা করছে। এটি ঘোষিত ফিচার নয় এবং এখনো চালু করা যায়নি। টিয়ারডাউনে একই কথোপকথনে লোকাল ও ক্লাউড মডেলের মধ্যে সুইচ করার ইঙ্গিতও আছে — সংযোগ ছাড়াই চ্যাট চলবে, অনলাইন হলে ক্লাউডের শক্তি ফিরবে। এটিকে দিকনির্দেশনা হিসেবে দেখুন, প্রকাশিত পণ্য হিসেবে নয়।'],
    facts: [['Model size', 'মডেলের সাইজ', '~2.6 GB download', '~২.৬ GB ডাউনলোড'], ['Evidence', 'প্রমাণ', 'APK teardown (Android Authority)', 'APK টিয়ারডাউন (Android Authority)'], ['Status', 'অবস্থা', 'Unreleased — cannot trigger yet', 'অপ্রকাশিত — এখনো চালু করা যায় না'], ['Idea', 'ধারণা', 'Local/cloud switching in one thread', 'একই থ্রেডে লোকাল/ক্লাউড সুইচ']],
  },
  {
    id: 'marlin', cat: 'small', status: 'claimed', img: U('photo-1518770660439-4636190af475'), src: 'kim',
    title: ['Marlin-4B: a small model with big claimed speed', 'Marlin-4B: বড় গতির দাবিসহ ছোট মডেল'],
    summary: ['2.6 GB (2.0 GB mobile build), claimed ~114.9 tokens/sec on Apple M4 Max, reported 66.0% average across six benchmarks.', '২.৬ GB (মোবাইল বিল্ড ২.০ GB), Apple M4 Max-এ দাবি করা গতি ~১১৪.৯ টোকেন/সেকেন্ড, ছয়টি বেঞ্চমার্কে রিপোর্ট করা গড় ৬৬.০%।'],
    detail: ['Marlin-4B is built on Qwen3.5-4B and uses recurrent KV memory with 4-bit quantization to stay small: 2.6 GB normally and 2.0 GB in its mobile build. Its makers claim about 114.9 tokens per second on an Apple M4 Max, and the Kim briefing reports a 66.0% average across six benchmarks. These are claimed/reported figures, not independently verified here — the workshop lesson is the technique: quantization plus smarter memory is how capable models shrink toward the pocket.', 'Marlin-4B তৈরি Qwen3.5-4B-র ওপর, recurrent KV মেমরি ও 4-bit quantization ব্যবহার করে ছোট থাকে: সাধারণত ২.৬ GB, মোবাইল বিল্ডে ২.০ GB। নির্মাতাদের দাবি Apple M4 Max-এ প্রায় ১১৪.৯ টোকেন/সেকেন্ড, আর Kim ব্রিফিংয়ে ছয়টি বেঞ্চমার্কে গড় ৬৬.০% রিপোর্ট করা হয়েছে। এগুলো দাবি/রিপোর্ট করা সংখ্যা, এখানে স্বাধীনভাবে যাচাই করা নয় — ওয়ার্কশপের শিক্ষা হলো কৌশলটি: quantization ও স্মার্ট মেমরিই সক্ষম মডেলকে পকেটের দিকে ছোট করে।'],
    facts: [['Size', 'সাইজ', '2.6 GB · 2.0 GB mobile', '২.৬ GB · মোবাইলে ২.০ GB'], ['Claimed speed', 'দাবি করা গতি', '~114.9 tok/s (Apple M4 Max)', '~১১৪.৯ টোকেন/সেকেন্ড (Apple M4 Max)'], ['Reported score', 'রিপোর্ট করা স্কোর', '66.0% avg, six benchmarks', 'গড় ৬৬.০%, ছয়টি বেঞ্চমার্ক'], ['Technique', 'কৌশল', 'Recurrent KV memory + 4-bit quantization', 'Recurrent KV মেমরি + 4-bit quantization']],
  },
  {
    id: 'magi2', cat: 'media', status: 'confirmed', img: U('photo-1574717024653-61fd2cf4d44d'), src: 'aiinfo',
    title: ['Sand AI releases MAGI-2 video + sound model', 'Sand AI MAGI-2 ভিডিও + সাউন্ড মডেল প্রকাশ করেছে'],
    summary: ['Weights and inference code released; generates video and sound together. Free for specified non-commercial use; commercial use needs a written license.', 'ওয়েটস ও ইনফারেন্স কোড প্রকাশিত; ভিডিও ও সাউন্ড একসঙ্গে তৈরি করে। নির্দিষ্ট অ-বাণিজ্যিক ব্যবহারে ফ্রি; বাণিজ্যিক ব্যবহারে লিখিত লাইসেন্স লাগবে।'],
    detail: ['Sand AI has released the weights and inference code for MAGI-2, a model that generates video and sound together rather than as separate steps. It is free for specified non-commercial use, while commercial use requires a written license. The reference setup is heavy — 8 GPUs with about 240 GB each — a useful contrast with the pocket-sized models elsewhere in this lab: not everything is shrinking at the same speed.', 'Sand AI MAGI-2-এর ওয়েটস ও ইনফারেন্স কোড প্রকাশ করেছে — এই মডেল আলাদা ধাপে নয়, ভিডিও ও সাউন্ড একসঙ্গে তৈরি করে। নির্দিষ্ট অ-বাণিজ্যিক ব্যবহারে এটি ফ্রি, বাণিজ্যিক ব্যবহারে লিখিত লাইসেন্স প্রয়োজন। রেফারেন্স সেটআপ ভারী — প্রায় ২৪০ GB করে ৮টি GPU — এই ল্যাবের পকেট-সাইজ মডেলগুলোর সঙ্গে ভালো তুলনা: সবকিছু একই গতিতে ছোট হচ্ছে না।'],
    facts: [['Released', 'প্রকাশিত', 'Weights + inference code', 'ওয়েটস + ইনফারেন্স কোড'], ['Generates', 'তৈরি করে', 'Video and sound together', 'ভিডিও ও সাউন্ড একসঙ্গে'], ['License', 'লাইসেন্স', 'Free for specified non-commercial use', 'নির্দিষ্ট অ-বাণিজ্যিক ব্যবহারে ফ্রি'], ['Reference setup', 'রেফারেন্স সেটআপ', '8 GPUs, ~240 GB each', '৮টি GPU, প্রতিটি ~২৪০ GB']],
  },
  {
    id: 'robbyant', cat: 'robots', status: 'confirmed', img: U('photo-1485827404703-89b55fcc595e'), src: 'aiinfo',
    title: ['Robbyant raises RMB 6 billion for robot models', 'রোবট মডেলের জন্য Robbyant তুলেছে RMB ৬ বিলিয়ন'],
    summary: ['A Series A of RMB 6B (~$840M) from 20+ investors, announced 29 Dec, for embodied/robot foundation models and commercial deployment.', '২০+ বিনিয়োগকারীর কাছ থেকে RMB ৬ বিলিয়ন (~$৮৪০M) সিরিজ A, ২৯ ডিসেম্বর ঘোষিত, embodied/রোবট ফাউন্ডেশন মডেল ও বাণিজ্যিক প্রয়োগের জন্য।'],
    detail: ['Robbyant (RobbyAnt) announced on 29 December a Series A round of RMB 6 billion, roughly $840 million, backed by more than 20 investors. The company works on embodied and robot foundation models — AI that perceives and acts in the physical world — and on commercial deployment. Edge thinking matters here too: a robot cannot wait on a distant server for every movement decision.', 'Robbyant (RobbyAnt) ২৯ ডিসেম্বর RMB ৬ বিলিয়ন, প্রায় $৮৪০ মিলিয়ন, সিরিজ A রাউন্ড ঘোষণা করেছে, ২০টির বেশি বিনিয়োগকারীর সমর্থনে। কোম্পানিটি embodied ও রোবট ফাউন্ডেশন মডেল — বাস্তব জগতে দেখে ও কাজ করে এমন এআই — এবং বাণিজ্যিক প্রয়োগ নিয়ে কাজ করে। এখানেও এজ চিন্তা জরুরি: রোবট প্রতিটি নড়াচড়ার সিদ্ধান্তে দূরের সার্ভারের অপেক্ষা করতে পারে না।'],
    facts: [['Round', 'রাউন্ড', 'Series A, RMB 6B (~$840M)', 'সিরিজ A, RMB ৬ বিলিয়ন (~$৮৪০M)'], ['Investors', 'বিনিয়োগকারী', '20+ investors', '২০+ বিনিয়োগকারী'], ['Announced', 'ঘোষণা', '29 Dec 2026', '২৯ ডিসেম্বর ২০২৬'], ['Focus', 'ফোকাস', 'Embodied/robot foundation models', 'Embodied/রোবট ফাউন্ডেশন মডেল']],
  },
  {
    id: 'google-intrusion', cat: 'security', status: 'confirmed', img: U('photo-1550751827-4bd374c3f58b'), src: 'all',
    title: ['Gemini 4 code copied in isolated test-environment intrusion', 'আলাদা টেস্ট পরিবেশে অনুপ্রবেশে Gemini 4 কোড কপি'],
    summary: ['On 24–25 Dec, Gemini 4 Hydrogen & Carbon code was copied via an employee-credential vulnerability. Google says no customer, user or training data or unreleased models were accessed.', '২৪–২৫ ডিসেম্বর কর্মীর ক্রেডেনশিয়াল দুর্বলতা দিয়ে Gemini 4 Hydrogen ও Carbon কোড কপি করা হয়। গুগল বলছে গ্রাহক, ব্যবহারকারী বা ট্রেনিং ডেটা কিংবা অপ্রকাশিত মডেলে প্রবেশ হয়নি।'],
    detail: ['Google disclosed that on 24–25 December, code for Gemini 4 Hydrogen and Carbon was copied during an intrusion into an isolated cloud testing environment, reached through an employee-credential vulnerability. Google says no customer data, user data, training data or unreleased models were accessed, there is no evidence of tampering, and it is assisting law enforcement. The lab lesson: isolation limited the blast radius — separate test environments and tight credential hygiene are security features, not paperwork.', 'গুগল জানিয়েছে ২৪–২৫ ডিসেম্বর কর্মীর ক্রেডেনশিয়াল দুর্বলতার মাধ্যমে আলাদা ক্লাউড টেস্টিং পরিবেশে অনুপ্রবেশ করে Gemini 4 Hydrogen ও Carbon-এর কোড কপি করা হয়। গুগল বলছে গ্রাহকের ডেটা, ব্যবহারকারীর ডেটা, ট্রেনিং ডেটা বা অপ্রকাশিত মডেলে প্রবেশ হয়নি, কারসাজির প্রমাণ নেই, এবং তারা আইন প্রয়োগকারী সংস্থাকে সহায়তা করছে। ল্যাবের শিক্ষা: আলাদা পরিবেশ ক্ষতির পরিধি সীমিত রেখেছে — পৃথক টেস্ট পরিবেশ ও কঠোর ক্রেডেনশিয়াল যত্ন নিরাপত্তা ফিচার, কাগজপত্র নয়।'],
    facts: [['When', 'কখন', '24–25 Dec 2026', '২৪–২৫ ডিসেম্বর ২০২৬'], ['Copied', 'কপি হয়েছে', 'Gemini 4 Hydrogen & Carbon code', 'Gemini 4 Hydrogen ও Carbon কোড'], ['Google says', 'গুগল বলছে', 'No customer/user/training data accessed', 'গ্রাহক/ব্যবহারকারী/ট্রেনিং ডেটায় প্রবেশ হয়নি'], ['Response', 'পদক্ষেপ', 'Assisting law enforcement', 'আইন প্রয়োগকারী সংস্থাকে সহায়তা']],
  },
  {
    id: 'codex-ios', cat: 'agents', status: 'confirmed', img: U('photo-1616348436168-de43ad0db179'), src: 'aiinfo',
    title: ['OpenAI Codex Cloud previews come to iPhone & iPad', 'iPhone ও iPad-এ আসছে OpenAI Codex Cloud প্রিভিউ'],
    summary: ['Eligible ChatGPT users can preview Codex Cloud app builds in the browser on iPhone/iPad — no Mac needed, per the Kim briefing.', 'যোগ্য ChatGPT ব্যবহারকারীরা iPhone/iPad-এর ব্রাউজারে Codex Cloud অ্যাপ বিল্ডের প্রিভিউ দেখতে পারবেন — Kim ব্রিফিং অনুযায়ী Mac লাগবে না।'],
    detail: ['OpenAI is bringing Codex Cloud app previews to iPhone and iPad: eligible ChatGPT users can open a build preview in the browser on their phone or tablet. The Kim briefing notes no Mac is needed. It is the same pocket direction as the rest of today’s lab — reviewing and steering software work from the device already in your hand.', 'OpenAI Codex Cloud অ্যাপ প্রিভিউ iPhone ও iPad-এ আনছে: যোগ্য ChatGPT ব্যবহারকারীরা ফোন বা ট্যাবলেটের ব্রাউজারে বিল্ড প্রিভিউ খুলতে পারবেন। Kim ব্রিফিং অনুযায়ী Mac প্রয়োজন নেই। এটি আজকের ল্যাবের বাকি অংশের মতোই পকেটমুখী দিক — হাতে থাকা ডিভাইস থেকেই সফটওয়্যার কাজ দেখা ও পরিচালনা করা।'],
    facts: [['Devices', 'ডিভাইস', 'iPhone & iPad, in browser', 'iPhone ও iPad, ব্রাউজারে'], ['For', 'কার জন্য', 'Eligible ChatGPT users', 'যোগ্য ChatGPT ব্যবহারকারী'], ['Mac needed', 'Mac লাগবে?', 'No (per Kim briefing)', 'না (Kim ব্রিফিং অনুযায়ী)'], ['What', 'কী', 'Codex Cloud app previews', 'Codex Cloud অ্যাপ প্রিভিউ']],
  },
  {
    id: 'smat', cat: 'agents', status: 'reported', img: U('photo-1519389950473-47ba0277781c'), src: 'kim',
    title: ['SMAT: coding agent teams that organize themselves', 'SMAT: নিজে নিজে সংগঠিত কোডিং এজেন্ট দল'],
    summary: ['No central supervisor: a reported 73% test pass rate vs 64% for fixed hierarchy, with over 40% cost cut. Paper submitted 21 Dec, publicized 29 Dec.', 'কেন্দ্রীয় সুপারভাইজার নেই: রিপোর্ট করা টেস্ট পাস ৭৩%, নির্দিষ্ট হায়ারার্কির ৬৪%-এর বিপরীতে, খরচ ৪০%-এর বেশি কম। পেপার জমা ২১ ডিসেম্বর, প্রচার ২৯ ডিসেম্বর।'],
    detail: ['SMAT is a self-organizing approach to coding agent teams with no central supervisor assigning every step. The Kim briefing reports a 73% test pass rate against 64% for a fixed hierarchy, with costs cut by more than 40%. The paper — from Microsoft Research Asia with Huazhong and Fudan universities — was submitted on 21 December and publicized on 29 December. Reported research results, worth watching rather than treating as settled.', 'SMAT হলো কোডিং এজেন্ট দলের নিজে-সংগঠিত পদ্ধতি, যেখানে প্রতিটি ধাপ বণ্টনকারী কেন্দ্রীয় সুপারভাইজার নেই। Kim ব্রিফিংয়ে রিপোর্ট করা হয়েছে টেস্ট পাস ৭৩%, নির্দিষ্ট হায়ারার্কির ৬৪%-এর বিপরীতে, খরচ ৪০%-এর বেশি কম। Microsoft Research Asia ও Huazhong ও Fudan বিশ্ববিদ্যালয়ের পেপারটি ২১ ডিসেম্বর জমা পড়ে, ২৯ ডিসেম্বর প্রচারিত হয়। এটি রিপোর্ট করা গবেষণা ফল — চূড়ান্ত ধরে না নিয়ে নজর রাখার মতো।'],
    facts: [['Test pass', 'টেস্ট পাস', '73% vs 64% fixed hierarchy (reported)', '৭৩% বনাম নির্দিষ্ট হায়ারার্কি ৬৪% (রিপোর্ট করা)'], ['Cost', 'খরচ', '>40% cut (reported)', '৪০%-এর বেশি কম (রিপোর্ট করা)'], ['Paper', 'পেপার', 'Submitted 21 Dec, publicized 29 Dec', 'জমা ২১ ডিসেম্বর, প্রচার ২৯ ডিসেম্বর'], ['Teams', 'দল', 'Microsoft Research Asia, Huazhong, Fudan', 'Microsoft Research Asia, Huazhong, Fudan']],
  },
  {
    id: 'claude-desktop', cat: 'privacy', status: 'confirmed', img: U('photo-1496181133206-80ce9b88a853'), src: 'all',
    title: ['Anthropic removes anti-fraud test code from Claude Desktop', 'Anthropic Claude Desktop থেকে অ্যান্টি-ফ্রড টেস্ট কোড সরিয়েছে'],
    summary: ['The test ran 15–27 Dec on under 10% of Free/Pro/Max/Ultra users; chats were not read, collected data is being deleted, and users should update.', 'টেস্টটি ১৫–২৭ ডিসেম্বর Free/Pro/Max/Ultra ব্যবহারকারীর ১০%-এর কমের ওপর চলেছিল; চ্যাট পড়া হয়নি, সংগৃহীত ডেটা মুছে ফেলা হচ্ছে, ব্যবহারকারীদের আপডেট করা উচিত।'],
    detail: ['Anthropic has updated Claude Desktop to remove anti-fraud test code. The test ran from 15 to 27 December and covered under 10% of Free, Pro, Max and Ultra users. Anthropic says chats were not read, the collected data is being deleted, and users should update the app. The workshop takeaway: when a test touches people’s machines, removal, deletion and a clear update path are part of the feature.', 'Anthropic অ্যান্টি-ফ্রড টেস্ট কোড সরাতে Claude Desktop আপডেট করেছে। টেস্টটি ১৫ থেকে ২৭ ডিসেম্বর চলেছিল এবং Free, Pro, Max ও Ultra ব্যবহারকারীর ১০%-এর কমকে অন্তর্ভুক্ত করেছিল। Anthropic বলছে চ্যাট পড়া হয়নি, সংগৃহীত ডেটা মুছে ফেলা হচ্ছে, এবং ব্যবহারকারীদের অ্যাপ আপডেট করা উচিত। ওয়ার্কশপের শিক্ষা: কোনো টেস্ট মানুষের মেশিন ছুঁলে, সরানো, মুছে ফেলা ও স্পষ্ট আপডেট পথই ফিচারের অংশ।'],
    facts: [['Test window', 'টেস্টের সময়', '15–27 Dec 2026', '১৫–২৭ ডিসেম্বর ২০২৬'], ['Coverage', 'আওতা', '<10% of Free/Pro/Max/Ultra', 'Free/Pro/Max/Ultra-র ১০%-এর কম'], ['Chats', 'চ্যাট', 'Not read, per Anthropic', 'পড়া হয়নি, Anthropic অনুযায়ী'], ['Action', 'করণীয়', 'Update Claude Desktop', 'Claude Desktop আপডেট করুন']],
  },
  {
    id: 'openai-chip', cat: 'small', status: 'reported', img: U('photo-1558494949-ef010cbdcc31'), src: 'all',
    title: ['OpenAI reportedly eyeing 2027 custom chip sales', 'রিপোর্ট অনুযায়ী OpenAI ২০২৭-এ কাস্টম চিপ বিক্রির দিকে তাকিয়ে'],
    summary: ['Reported by FT: custom chip sales with Broadcom in 2027 and an ad-funded free tier. Reported, not confirmed.', 'FT-র রিপোর্ট: Broadcom-এর সঙ্গে ২০২৭-এ কাস্টম চিপ বিক্রি ও বিজ্ঞাপন-নির্ভর ফ্রি টিয়ার। রিপোর্ট করা, নিশ্চিত নয়।'],
    detail: ['The Financial Times reportedly says OpenAI is eyeing sales of custom chips with Broadcom in 2027, alongside an ad-funded free tier. This is reported, not confirmed by OpenAI. It still belongs in the lab: whoever controls the silicon controls how cheaply models can run — in data centers today, and possibly closer to the pocket tomorrow.', 'Financial Times-এর রিপোর্ট অনুযায়ী OpenAI Broadcom-এর সঙ্গে ২০২৭-এ কাস্টম চিপ বিক্রি এবং বিজ্ঞাপন-নির্ভর ফ্রি টিয়ারের দিকে তাকিয়ে আছে। এটি রিপোর্ট করা, OpenAI দ্বারা নিশ্চিত নয়। তবু এটি ল্যাবে থাকার মতো: সিলিকন যার হাতে, মডেল কত সস্তায় চলবে তা তার হাতে — আজ ডেটা সেন্টারে, আগামীতে হয়তো পকেটের আরও কাছে।'],
    facts: [['Reported by', 'রিপোর্ট করেছে', 'FT (Financial Times)', 'FT (Financial Times)'], ['Partner named', 'নাম উল্লেখিত অংশীদার', 'Broadcom', 'Broadcom'], ['Timeline', 'সময়সীমা', '2027 (reported)', '২০২৭ (রিপোর্ট করা)'], ['Status', 'অবস্থা', 'Not confirmed', 'নিশ্চিত নয়']],
  },
  {
    id: 'stem-fission', cat: 'media', status: 'confirmed', img: U('photo-1470225620780-dba8ba36b745'), src: 'aiinfo',
    title: ['Meta Stem Fission separates songs into tracks', 'Meta Stem Fission গানকে আলাদা ট্র্যাকে ভাগ করে'],
    summary: ['Meta’s Stem Fission models split a finished song back into separate tracks (stems), per AI.info’s brief item.', 'AI.info-র সংক্ষিপ্ত আইটেম অনুযায়ী Meta-র Stem Fission মডেল তৈরি গানকে আবার আলাদা ট্র্যাকে (স্টেমে) ভাগ করে।'],
    detail: ['AI.info briefly notes Meta’s Stem Fission models, which separate a finished song into its individual tracks — vocals, drums, bass and the rest. Source separation like this is a classic candidate for on-device processing: musicians and editors get stems without uploading unreleased work to a server.', 'AI.info সংক্ষেপে Meta-র Stem Fission মডেলের কথা উল্লেখ করেছে, যা তৈরি গানকে তার আলাদা ট্র্যাকে ভাগ করে — ভোকাল, ড্রামস, বেস ও বাকি সব। এই ধরনের সোর্স সেপারেশন ডিভাইসে প্রসেসিংয়ের ক্লাসিক প্রার্থী: অপ্রকাশিত কাজ সার্ভারে আপলোড না করেই সংগীতশিল্পী ও এডিটররা স্টেম পান।'],
    facts: [['What', 'কী', 'Song-to-tracks separation', 'গান থেকে ট্র্যাক আলাদা করা'], ['Maker', 'নির্মাতা', 'Meta', 'Meta'], ['Coverage', 'কভারেজ', 'Brief item in AI.info Daily', 'AI.info Daily-তে সংক্ষিপ্ত আইটেম'], ['Edge angle', 'এজ দিক', 'Stems without uploading work', 'কাজ আপলোড না করে স্টেম']],
  },
  {
    id: 'munich-twin', cat: 'robots', status: 'confirmed', img: U('photo-1449965408869-eaa3f722e40d'), src: 'aiinfo',
    title: ['Munich digital twin + 10,000 driving scenarios planned', 'মিউনিখ ডিজিটাল টুইন + ১০,০০০ ড্রাইভিং সিনারিওর পরিকল্পনা'],
    summary: ['TUM and SimForge plan a digital twin of Munich with 10,000 autonomous-driving scenarios for testing.', 'TUM ও SimForge পরীক্ষার জন্য মিউনিখের ডিজিটাল টুইন ও ১০,০০০ অটোনোমাস-ড্রাইভিং সিনারিওর পরিকল্পনা করেছে।'],
    detail: ['The Technical University of Munich (TUM) and SimForge plan a digital twin of Munich together with 10,000 autonomous-driving scenarios. Testing in a simulated city lets engineers rehearse rare, dangerous moments thousands of times before a real car meets them — simulation first, streets second.', 'Technical University of Munich (TUM) ও SimForge মিউনিখের ডিজিটাল টুইন এবং ১০,০০০ অটোনোমাস-ড্রাইভিং সিনারিওর পরিকল্পনা করেছে। সিমুলেটেড শহরে পরীক্ষা করলে প্রকৌশলীরা বিরল, বিপজ্জনক মুহূর্ত হাজারবার অনুশীলন করতে পারেন বাস্তব গাড়ি সেগুলোর মুখোমুখি হওয়ার আগেই — আগে সিমুলেশন, পরে রাস্তা।'],
    facts: [['Who', 'কারা', 'TUM + SimForge', 'TUM + SimForge'], ['Plan', 'পরিকল্পনা', 'Digital twin of Munich', 'মিউনিখের ডিজিটাল টুইন'], ['Scenarios', 'সিনারিও', '10,000 autonomous-driving scenarios', '১০,০০০ অটোনোমাস-ড্রাইভিং সিনারিও'], ['Why', 'কেন', 'Rehearse rare moments safely', 'বিরল মুহূর্ত নিরাপদে অনুশীলন']],
  },
];

const T = {
  en: {
    nav: ['Stations', 'Pocket Fit', 'Compare', 'Checklist', 'Timeline', 'Reality Check', 'FAQ'],
    eyebrow: 'Daily AI workshop · 30 December 2026',
    h1a: 'AI is moving into', h1b: 'your pocket.',
    lede: 'Welcome to the AI Edge Lab — a hands-on workshop built from today’s AI updates. Speech models smaller than a photo album, chat that works with no signal, robots learning in simulated cities: walk the stations, run the calculator, and check what is real.',
    cta1: 'Enter the lab stations', cta2: 'Try Pocket Fit',
    stats: [['30–38 MiB', 'TinyASR per language'], ['~2.6 GB', 'offline Gemma 4 (testing)'], ['75', 'TinyASR languages']],
    heroCap: 'On the bench today: ', heroCapP: 'models that run where you are — phone, browser, robot — instead of waiting on a distant server.',
    briefH: 'Today’s brief — 30 Dec 2026',
    brief: [['Speech shrinks', 'Telegram open-sourced TinyASR: offline transcription on the device, no cloud API cost.'], ['Chat goes offline', 'Google is testing a downloadable ~2.6 GB Gemma 4 for Gemini — unreleased, found in a teardown.'], ['Small gets fast', 'Marlin-4B claims ~114.9 tok/s on M4 Max at 2.0–2.6 GB. Claimed, not verified here.'], ['Trust still matters', 'A Gemini 4 code copy in an isolated test environment, and Claude Desktop removing test code.']],
    stationsK: 'Lab stations', stationsH: 'Twelve benches, one direction: closer to you',
    stationsP: 'Each station is one of today’s verified stories. Filter by bench, search by keyword, and open any station for the full notes, facts and source.',
    searchPh: 'Search stations…', open: 'Open station', noRes: 'No station matches that search. Try a shorter word.',
    status: { confirmed: 'Confirmed', claimed: 'Claimed', unreleased: 'Unreleased', reported: 'Reported' } as Record<string, string>,
    source: 'Source', readSource: 'Read the source',
    calcK: 'Hands-on tool', calcH: 'Pocket Fit calculator',
    calcP: 'Would a model fit your phone and your connection? Move the sliders — the maths updates instantly. Download time assumes your full connection speed, so treat it as a best case.',
    modelSize: 'Model size', storage: 'Free phone storage', speed: 'Connection speed',
    presets: 'Try today’s sizes:', resultH: 'Your pocket verdict',
    dlTime: 'Download time (best case)', share: 'Share of free storage', left: 'Storage left after', perDay: 'Models like this per 10 GB',
    verdicts: ['Featherweight. This downloads in a blink and barely touches storage — true pocket AI.', 'Comfortable fit. A short wait on a decent connection, and plenty of room to spare.', 'Workable, but plan it: download on Wi-Fi and keep an eye on storage.', 'Heavy for a pocket. Possible on a big phone, painful on a small one — Wi-Fi strongly advised.', 'Too heavy for this phone setup. Free up space or pick a smaller model.'],
    compareK: 'Size bench', compareH: 'How small is “small”, really?',
    compareP: 'Today’s model sizes side by side, on one honest scale. The gap between a speech model and a chat model is the story of this lab.',
    bars: [['TinyASR (per language)', 'INT4, offline speech', '38 MiB'], ['Marlin-4B mobile build', '4-bit, claimed speed', '2.0 GB'], ['Marlin-4B standard', 'based on Qwen3.5-4B', '2.6 GB'], ['Gemma 4 for offline Gemini', 'downloadable, unreleased', '~2.6 GB']],
    compareNote: 'Sizes as reported on 30 Dec 2026 by the sources below. Marlin-4B speed (~114.9 tok/s on Apple M4 Max) and its 66.0% six-benchmark average are claimed/reported figures.',
    tokenH: 'Feel the claimed speed', tokenP: 'Marlin-4B claims about 114.9 tokens per second. Press play to stream placeholder tokens at that claimed rate for three seconds — roughly a short paragraph appearing almost at once.',
    tokenBtn: 'Play 3 seconds at claimed rate', tokenCount: 'tokens streamed',
    checkK: 'Readiness bench', checkH: 'Is your pocket ready for on-device AI?',
    checkP: 'Tick what is true for you. Your answers stay on this device (localStorage) — fittingly, nothing leaves the pocket.',
    checks: [['I have a few GB of free storage', 'Offline chat models today are around 2–2.6 GB before anything else.'], ['I can download big files on Wi-Fi', 'A 2.6 GB model on slow mobile data is a long, expensive wait.'], ['I use voice notes or captions', 'On-device speech like TinyASR shines for transcription and accessibility.'], ['I travel through low-signal areas', 'Offline models keep working where the network does not.'], ['I care about private chats staying private', 'On-device processing means prompts need not leave the phone.'], ['My phone is reasonably recent', 'Newer chips run quantized models far more smoothly.'], ['I update my apps when asked', 'The Claude Desktop story shows updates can remove test code.'], ['I check whether a feature is released or rumoured', 'Teardowns and reports are signals, not shipped products.']],
    scoreH: 'Pocket readiness', scoreMsgs: ['Just warming up the bench. Start with free storage and Wi-Fi downloads.', 'Getting there. A small speech model would already fit your pocket.', 'Pocket-ready. An offline chat model is a realistic next step.', 'Fully lab-ready. You are set for the on-device wave.'],
    reset: 'Reset checklist',
    tlK: 'Week on the bench', tlH: 'Timeline: 24–30 December 2026',
    timeline: [['15–27 Dec', 'Claude Desktop anti-fraud test window', 'Anthropic’s test covered under 10% of Free/Pro/Max/Ultra users; removal update followed, collected data being deleted.'], ['21 Dec', 'SMAT paper submitted', 'Self-organizing coding agent teams, later publicized on 29 Dec with reported 73% test pass.'], ['24–25 Dec', 'Gemini 4 code copied', 'Intrusion into an isolated cloud testing environment via an employee-credential vulnerability.'], ['29 Dec', 'Robbyant announces RMB 6B Series A', 'Embodied/robot foundation models and commercial deployment, 20+ investors.'], ['29 Dec', 'Claude Desktop update reported', 'Anti-fraud test code removed; users advised to update.'], ['30 Dec', 'Today’s lab opens', 'TinyASR open-sourced, offline Gemini testing spotted, Marlin-4B claimed speeds, MAGI-2 released.']],
    realK: 'Reality check', realH: 'Confirmed, claimed, unreleased, reported',
    realP: 'Not every headline is a product. Here is today’s board, sorted by how solid each item is — so you never mistake a teardown for a launch.',
    thItem: 'Item', thStatus: 'Status', thMeaning: 'What it means for you',
    reality: [['TinyASR open-sourced (75 languages)', 'confirmed', 'You can build with it now; offline speech with no cloud API cost.'], ['MAGI-2 weights + code released', 'confirmed', 'Available for specified non-commercial use; heavy hardware for the reference setup.'], ['Robbyant RMB 6B Series A', 'confirmed', 'Announced 29 Dec; robot foundation models get serious funding.'], ['Gemini 4 code copied in test environment', 'confirmed', 'Disclosed by Google; no customer/user/training data accessed, per Google.'], ['Claude Desktop test code removed', 'confirmed', 'Update the app; collected data is being deleted.'], ['Marlin-4B ~114.9 tok/s, 66.0% average', 'claimed', 'Maker/briefing figures — promising, not independently verified here.'], ['SMAT 73% vs 64%, >40% cost cut', 'reported', 'Research results as reported; watch for replication.'], ['Offline Gemini with ~2.6 GB Gemma 4', 'unreleased', 'Found in an APK teardown; not announced, cannot trigger yet.'], ['OpenAI 2027 chip sales + ad free tier', 'reported', 'FT reporting, not confirmed by OpenAI.']],
    faqK: 'Workshop questions', faqH: 'Questions from the bench',
    faqs: [['What is “edge AI” in plain words?', 'AI that runs on the device in front of you — phone, laptop, browser, robot — instead of a faraway server. It works offline, answers fast, and keeps data local. TinyASR and the offline Gemini test are today’s clearest examples.'], ['Why do model sizes matter so much?', 'Size decides whether a model fits your storage, how long the download takes, and how smoothly it runs. A 38 MiB speech model fits almost anywhere; a 2.6 GB chat model needs planning. The Pocket Fit calculator above shows the trade-off with your own numbers.'], ['Is offline Gemini available now?', 'No. It was found in an APK teardown by Android Authority, is not announced, and could not be triggered yet. Treat it as a direction signal, not a feature you can switch on today.'], ['Should I trust the Marlin-4B speed claim?', 'Treat it as claimed: about 114.9 tokens per second on an Apple M4 Max, with a reported 66.0% average across six benchmarks. Independent testing on your own hardware is the real proof.'], ['What should I do about the Claude Desktop test code?', 'Update Claude Desktop. Anthropic says the 15–27 Dec anti-fraud test covered under 10% of Free/Pro/Max/Ultra users, chats were not read, and collected data is being deleted.'], ['Does on-device AI replace the cloud?', 'Not entirely. MAGI-2’s reference setup (8 GPUs at ~240 GB each) shows frontier media models still live in data centres. The pattern is hybrid: small, private, instant tasks on the device; heavy lifting in the cloud — exactly the local/cloud switching spotted in the Gemini teardown.']],
    srcK: 'Sources', srcH: 'Where today’s stories came from',
    srcP: 'Every station above is drawn from these three briefings of 30 December 2026. Company-reported and claimed figures are labelled as such throughout the lab.',
    srcCards: [['Daily AI briefing used for MAGI-2, Robbyant, Codex Cloud previews, Stem Fission and the Munich digital twin.'], ['Daily AI news used for TinyASR, the offline Gemini teardown, the Gemini 4 intrusion, Claude Desktop and the OpenAI chip report.'], ['Daily briefing used for Marlin-4B, SMAT and the Codex “no Mac needed” detail.']],
    visit: 'Visit source',
    footTag: 'A hands-on workshop on AI moving onto the device itself, built from the AI updates of 30 December 2026.',
    portfolio: 'Portfolio', builtBy: 'Built by Isahak Ali — building modern websites with AI.',
    footNote: 'Claimed, reported and unreleased items are labelled in the lab. Figures belong to their makers and sources; check the source links for the full context.',
    close: 'Close',
  },
  bn: {
    nav: ['স্টেশন', 'পকেট ফিট', 'তুলনা', 'চেকলিস্ট', 'টাইমলাইন', 'রিয়ালিটি চেক', 'জিজ্ঞাসা'],
    eyebrow: 'প্রতিদিনের এআই ওয়ার্কশপ · ৩০ ডিসেম্বর ২০২৬',
    h1a: 'এআই ঢুকছে', h1b: 'আপনার পকেটে।',
    lede: 'এআই এজ ল্যাবে স্বাগতম — আজকের এআই আপডেট দিয়ে তৈরি হাতে-কলমে ওয়ার্কশপ। ছবির অ্যালবামের চেয়েও ছোট স্পিচ মডেল, সিগন্যাল ছাড়াই চলা চ্যাট, সিমুলেটেড শহরে শেখা রোবট: স্টেশনগুলো ঘুরুন, ক্যালকুলেটর চালান, আর দেখুন কোনটা সত্যি।',
    cta1: 'ল্যাব স্টেশনে ঢুকুন', cta2: 'পকেট ফিট দেখুন',
    stats: [['৩০–৩৮ MiB', 'প্রতি ভাষায় TinyASR'], ['~২.৬ GB', 'অফলাইন Gemma 4 (পরীক্ষায়)'], ['৭৫', 'TinyASR ভাষা']],
    heroCap: 'আজ বেঞ্চে আছে: ', heroCapP: 'দূরের সার্ভারের অপেক্ষা না করে যেখানে আছেন সেখানেই চলা মডেল — ফোন, ব্রাউজার, রোবট।',
    briefH: 'আজকের ব্রিফ — ৩০ ডিসেম্বর ২০২৬',
    brief: [['স্পিচ ছোট হচ্ছে', 'টেলিগ্রাম TinyASR ওপেন-সোর্স করেছে: ডিভাইসেই অফলাইন ট্রান্সক্রিপশন, ক্লাউড API খরচ নেই।'], ['চ্যাট অফলাইনে যাচ্ছে', 'গুগল জেমিনির জন্য ডাউনলোডযোগ্য ~২.৬ GB Gemma 4 পরীক্ষা করছে — অপ্রকাশিত, টিয়ারডাউনে পাওয়া।'], ['ছোট হচ্ছে দ্রুত', 'Marlin-4B-র দাবি M4 Max-এ ~১১৪.৯ টোকেন/সেকেন্ড, সাইজ ২.০–২.৬ GB। দাবি করা, এখানে যাচাই করা নয়।'], ['আস্থা এখনো জরুরি', 'আলাদা টেস্ট পরিবেশে Gemini 4 কোড কপি, আর Claude Desktop থেকে টেস্ট কোড সরানো।']],
    stationsK: 'ল্যাব স্টেশন', stationsH: 'বারোটি বেঞ্চ, একটাই দিক: আপনার আরও কাছে',
    stationsP: 'প্রতিটি স্টেশন আজকের একটি যাচাই করা খবর। বেঞ্চ অনুযায়ী ফিল্টার করুন, কীওয়ার্ড দিয়ে খুঁজুন, আর পুরো নোট, তথ্য ও সূত্রের জন্য যেকোনো স্টেশন খুলুন।',
    searchPh: 'স্টেশন খুঁজুন…', open: 'স্টেশন খুলুন', noRes: 'এই খোঁজে কোনো স্টেশন মিলল না। ছোট শব্দ দিয়ে চেষ্টা করুন।',
    status: { confirmed: 'নিশ্চিত', claimed: 'দাবি করা', unreleased: 'অপ্রকাশিত', reported: 'রিপোর্ট করা' } as Record<string, string>,
    source: 'সূত্র', readSource: 'সূত্রটি পড়ুন',
    calcK: 'হাতে-কলমে টুল', calcH: 'পকেট ফিট ক্যালকুলেটর',
    calcP: 'একটি মডেল কি আপনার ফোন ও সংযোগে মানাবে? স্লাইডার নাড়ান — হিসাব সঙ্গে সঙ্গে বদলাবে। ডাউনলোড সময়ে পুরো সংযোগ গতি ধরা হয়েছে, তাই এটিকে সেরা ক্ষেত্র ধরুন।',
    modelSize: 'মডেলের সাইজ', storage: 'ফোনের ফাঁকা স্টোরেজ', speed: 'সংযোগের গতি',
    presets: 'আজকের সাইজগুলো দেখুন:', resultH: 'আপনার পকেটের রায়',
    dlTime: 'ডাউনলোড সময় (সেরা ক্ষেত্রে)', share: 'ফাঁকা স্টোরেজের অংশ', left: 'পরে বাকি স্টোরেজ', perDay: '১০ GB-তে এমন মডেল',
    verdicts: ['পালকের মতো হালকা। চোখের পলকে ডাউনলোড, স্টোরেজে প্রায় ছোঁয়াই লাগে না — সত্যিকারের পকেট এআই।', 'আরামদায়ক মানানসই। ভালো সংযোগে অল্প অপেক্ষা, জায়গাও অনেক বাকি।', 'চলবে, তবে পরিকল্পনা করুন: Wi-Fi-তে ডাউনলোড করুন, স্টোরেজের দিকে নজর রাখুন।', 'পকেটের জন্য ভারী। বড় ফোনে সম্ভব, ছোট ফোনে কষ্টকর — Wi-Fi জোরালোভাবে পরামর্শযোগ্য।', 'এই ফোন সেটআপের জন্য বেশি ভারী। জায়গা খালি করুন বা ছোট মডেল বাছুন।'],
    compareK: 'সাইজ বেঞ্চ', compareH: '“ছোট” আসলে কতটা ছোট?',
    compareP: 'আজকের মডেল সাইজগুলো একই সৎ স্কেলে পাশাপাশি। স্পিচ মডেল আর চ্যাট মডেলের ব্যবধানই এই ল্যাবের গল্প।',
    bars: [['TinyASR (প্রতি ভাষায়)', 'INT4, অফলাইন স্পিচ', '৩৮ MiB'], ['Marlin-4B মোবাইল বিল্ড', '4-bit, দাবি করা গতি', '২.০ GB'], ['Marlin-4B স্ট্যান্ডার্ড', 'Qwen3.5-4B ভিত্তিক', '২.৬ GB'], ['অফলাইন জেমিনির Gemma 4', 'ডাউনলোডযোগ্য, অপ্রকাশিত', '~২.৬ GB']],
    compareNote: 'সাইজগুলো ৩০ ডিসেম্বর ২০২৬-এ নিচের সূত্রগুলোর রিপোর্ট অনুযায়ী। Marlin-4B-র গতি (Apple M4 Max-এ ~১১৪.৯ টোকেন/সেকেন্ড) ও ছয় বেঞ্চমার্কে গড় ৬৬.০% দাবি/রিপোর্ট করা সংখ্যা।',
    tokenH: 'দাবি করা গতিটা অনুভব করুন', tokenP: 'Marlin-4B-র দাবি প্রতি সেকেন্ডে প্রায় ১১৪.৯ টোকেন। প্লে চাপলে সেই দাবি করা গতিতে তিন সেকেন্ড প্লেসহোল্ডার টোকেন আসবে — প্রায় একটা ছোট অনুচ্ছেদ একবারে হাজির হওয়ার মতো।',
    tokenBtn: 'দাবি করা গতিতে ৩ সেকেন্ড চালান', tokenCount: 'টোকেন এসেছে',
    checkK: 'প্রস্তুতি বেঞ্চ', checkH: 'আপনার পকেট কি ডিভাইসের এআইয়ের জন্য প্রস্তুত?',
    checkP: 'যা সত্যি তাতে টিক দিন। আপনার উত্তর এই ডিভাইসেই থাকে (localStorage) — যথাযথভাবেই, পকেট থেকে কিছু বের হয় না।',
    checks: [['আমার কয়েক GB ফাঁকা স্টোরেজ আছে', 'আজকের অফলাইন চ্যাট মডেল অন্য কিছুর আগেই প্রায় ২–২.৬ GB।'], ['আমি Wi-Fi-তে বড় ফাইল ডাউনলোড করতে পারি', 'ধীর মোবাইল ডেটায় ২.৬ GB মডেল মানে লম্বা, ব্যয়বহুল অপেক্ষা।'], ['আমি ভয়েস নোট বা ক্যাপশন ব্যবহার করি', 'TinyASR-এর মতো ডিভাইসের স্পিচ ট্রান্সক্রিপশন ও অ্যাক্সেসিবিলিটিতে উজ্জ্বল।'], ['আমি কম-সিগন্যাল এলাকা দিয়ে যাতায়াত করি', 'নেটওয়ার্ক না থাকলেও অফলাইন মডেল চলতে থাকে।'], ['ব্যক্তিগত চ্যাট ব্যক্তিগত থাকা আমার কাছে জরুরি', 'ডিভাইসে প্রসেসিং মানে প্রম্পট ফোন ছাড়তে হয় না।'], ['আমার ফোন মোটামুটি নতুন', 'নতুন চিপ quantization করা মডেল অনেক মসৃণভাবে চালায়।'], ['বলা হলে আমি অ্যাপ আপডেট করি', 'Claude Desktop-এর ঘটনা দেখায় আপডেট টেস্ট কোড সরাতে পারে।'], ['ফিচার প্রকাশিত নাকি গুজব, তা আমি যাচাই করি', 'টিয়ারডাউন ও রিপোর্ট দিকনির্দেশনা, প্রকাশিত পণ্য নয়।']],
    scoreH: 'পকেট প্রস্তুতি', scoreMsgs: ['বেঞ্চ সবে গরম হচ্ছে। ফাঁকা স্টোরেজ ও Wi-Fi ডাউনলোড দিয়ে শুরু করুন।', 'এগোচ্ছেন। একটি ছোট স্পিচ মডেল ইতিমধ্যেই আপনার পকেটে মানাবে।', 'পকেট-প্রস্তুত। অফলাইন চ্যাট মডেল বাস্তবসম্মত পরের ধাপ।', 'সম্পূর্ণ ল্যাব-প্রস্তুত। ডিভাইসের ঢেউয়ের জন্য আপনি তৈরি।'],
    reset: 'চেকলিস্ট রিসেট করুন',
    tlK: 'বেঞ্চে সপ্তাহ', tlH: 'টাইমলাইন: ২৪–৩০ ডিসেম্বর ২০২৬',
    timeline: [['১৫–২৭ ডিসে', 'Claude Desktop অ্যান্টি-ফ্রড টেস্টের সময়', 'Anthropic-র টেস্ট Free/Pro/Max/Ultra ব্যবহারকারীর ১০%-এর কমকে অন্তর্ভুক্ত করেছিল; সরানোর আপডেট এসেছে, সংগৃহীত ডেটা মুছে ফেলা হচ্ছে।'], ['২১ ডিসে', 'SMAT পেপার জমা', 'নিজে-সংগঠিত কোডিং এজেন্ট দল, পরে ২৯ ডিসেম্বর রিপোর্ট করা ৭৩% টেস্ট পাসসহ প্রচারিত।'], ['২৪–২৫ ডিসে', 'Gemini 4 কোড কপি', 'কর্মীর ক্রেডেনশিয়াল দুর্বলতা দিয়ে আলাদা ক্লাউড টেস্টিং পরিবেশে অনুপ্রবেশ।'], ['২৯ ডিসে', 'Robbyant RMB ৬ বিলিয়ন সিরিজ A ঘোষণা', 'Embodied/রোবট ফাউন্ডেশন মডেল ও বাণিজ্যিক প্রয়োগ, ২০+ বিনিয়োগকারী।'], ['২৯ ডিসে', 'Claude Desktop আপডেট রিপোর্ট', 'অ্যান্টি-ফ্রড টেস্ট কোড সরানো হয়েছে; ব্যবহারকারীদের আপডেটের পরামর্শ।'], ['৩০ ডিসে', 'আজকের ল্যাব খুলল', 'TinyASR ওপেন-সোর্স, অফলাইন জেমিনি পরীক্ষা ধরা পড়ল, Marlin-4B-র দাবি করা গতি, MAGI-2 প্রকাশিত।']],
    realK: 'রিয়ালিটি চেক', realH: 'নিশ্চিত, দাবি করা, অপ্রকাশিত, রিপোর্ট করা',
    realP: 'প্রতিটি হেডলাইন পণ্য নয়। আজকের বোর্ডটি প্রতিটি আইটেম কতটা শক্ত তার ভিত্তিতে সাজানো — যাতে টিয়ারডাউনকে লঞ্চ ভেবে ভুল না করেন।',
    thItem: 'আইটেম', thStatus: 'অবস্থা', thMeaning: 'আপনার জন্য অর্থ',
    reality: [['TinyASR ওপেন-সোর্স (৭৫ ভাষা)', 'confirmed', 'এখনই এটি দিয়ে বানাতে পারেন; ক্লাউড API খরচ ছাড়া অফলাইন স্পিচ।'], ['MAGI-2 ওয়েটস + কোড প্রকাশিত', 'confirmed', 'নির্দিষ্ট অ-বাণিজ্যিক ব্যবহারে পাওয়া যাচ্ছে; রেফারেন্স সেটআপে ভারী হার্ডওয়্যার।'], ['Robbyant RMB ৬ বিলিয়ন সিরিজ A', 'confirmed', '২৯ ডিসেম্বর ঘোষিত; রোবট ফাউন্ডেশন মডেল গুরুতর তহবিল পেল।'], ['টেস্ট পরিবেশে Gemini 4 কোড কপি', 'confirmed', 'গুগল প্রকাশ করেছে; গুগল অনুযায়ী গ্রাহক/ব্যবহারকারী/ট্রেনিং ডেটায় প্রবেশ হয়নি।'], ['Claude Desktop টেস্ট কোড সরানো', 'confirmed', 'অ্যাপ আপডেট করুন; সংগৃহীত ডেটা মুছে ফেলা হচ্ছে।'], ['Marlin-4B ~১১৪.৯ টোকেন/সেকেন্ড, গড় ৬৬.০%', 'claimed', 'নির্মাতা/ব্রিফিংয়ের সংখ্যা — প্রতিশ্রুতিশীল, এখানে স্বাধীনভাবে যাচাই করা নয়।'], ['SMAT ৭৩% বনাম ৬৪%, খরচ ৪০%-এর বেশি কম', 'reported', 'রিপোর্ট করা গবেষণা ফল; পুনরাবৃত্তির দিকে নজর রাখুন।'], ['~২.৬ GB Gemma 4 দিয়ে অফলাইন জেমিনি', 'unreleased', 'APK টিয়ারডাউনে পাওয়া; ঘোষিত নয়, এখনো চালু করা যায় না।'], ['OpenAI ২০২৭ চিপ বিক্রি + বিজ্ঞাপন ফ্রি টিয়ার', 'reported', 'FT-র রিপোর্ট, OpenAI দ্বারা নিশ্চিত নয়।']],
    faqK: 'ওয়ার্কশপের প্রশ্ন', faqH: 'বেঞ্চ থেকে প্রশ্ন',
    faqs: [['সহজ কথায় “এজ এআই” কী?', 'দূরের সার্ভারের বদলে সামনের ডিভাইসেই চলা এআই — ফোন, ল্যাপটপ, ব্রাউজার, রোবট। অফলাইনে চলে, দ্রুত উত্তর দেয়, ডেটা লোকাল রাখে। TinyASR ও অফলাইন জেমিনি পরীক্ষা আজকের স্পষ্ট উদাহরণ।'], ['মডেলের সাইজ এত জরুরি কেন?', 'সাইজ ঠিক করে মডেল স্টোরেজে মানাবে কিনা, ডাউনলোডে কতক্ষণ লাগবে, আর কত মসৃণ চলবে। ৩৮ MiB স্পিচ মডেল প্রায় সবখানে মানায়; ২.৬ GB চ্যাট মডেলের পরিকল্পনা লাগে। উপরের পকেট ফিট ক্যালকুলেটর আপনার নিজের সংখ্যায় এই হিসাব দেখায়।'], ['অফলাইন জেমিনি কি এখন পাওয়া যাচ্ছে?', 'না। Android Authority-র APK টিয়ারডাউনে এটি পাওয়া গেছে, ঘোষিত নয়, এবং এখনো চালু করা যায়নি। এটিকে দিকনির্দেশনা ধরুন, আজ চালু করা যায় এমন ফিচার নয়।'], ['Marlin-4B-র গতির দাবি বিশ্বাস করব?', 'দাবি হিসেবেই ধরুন: Apple M4 Max-এ প্রতি সেকেন্ডে প্রায় ১১৪.৯ টোকেন, ছয় বেঞ্চমার্কে রিপোর্ট করা গড় ৬৬.০%। নিজের হার্ডওয়্যারে স্বাধীন পরীক্ষাই আসল প্রমাণ।'], ['Claude Desktop টেস্ট কোড নিয়ে কী করব?', 'Claude Desktop আপডেট করুন। Anthropic বলছে ১৫–২৭ ডিসেম্বরের অ্যান্টি-ফ্রড টেস্ট Free/Pro/Max/Ultra ব্যবহারকারীর ১০%-এর কমকে অন্তর্ভুক্ত করেছিল, চ্যাট পড়া হয়নি, সংগৃহীত ডেটা মুছে ফেলা হচ্ছে।'], ['ডিভাইসের এআই কি ক্লাউডের জায়গা নেবে?', 'পুরোপুরি নয়। MAGI-2-র রেফারেন্স সেটআপ (প্রায় ২৪০ GB করে ৮টি GPU) দেখায় অগ্রণী মিডিয়া মডেল এখনো ডেটা সেন্টারেই থাকে। ধারাটি হাইব্রিড: ছোট, ব্যক্তিগত, তাৎক্ষণিক কাজ ডিভাইসে; ভারী কাজ ক্লাউডে — ঠিক জেমিনি টিয়ারডাউনে দেখা লোকাল/ক্লাউড সুইচের মতো।']],
    srcK: 'সূত্র', srcH: 'আজকের খবরগুলো কোথা থেকে এলো',
    srcP: 'উপরের প্রতিটি স্টেশন ৩০ ডিসেম্বর ২০২৬-এর এই তিনটি ব্রিফিং থেকে নেওয়া। কোম্পানির রিপোর্ট করা ও দাবি করা সংখ্যা পুরো ল্যাবে সেভাবেই চিহ্নিত।',
    srcCards: [['MAGI-2, Robbyant, Codex Cloud প্রিভিউ, Stem Fission ও মিউনিখ ডিজিটাল টুইনের জন্য ব্যবহৃত দৈনিক এআই ব্রিফিং।'], ['TinyASR, অফলাইন জেমিনি টিয়ারডাউন, Gemini 4 অনুপ্রবেশ, Claude Desktop ও OpenAI চিপ রিপোর্টের জন্য ব্যবহৃত দৈনিক এআই খবর।'], ['Marlin-4B, SMAT ও Codex “Mac লাগবে না” তথ্যের জন্য ব্যবহৃত দৈনিক ব্রিফিং।']],
    visit: 'সূত্র দেখুন',
    footTag: 'ডিভাইসেই এআই চলে আসা নিয়ে হাতে-কলমে ওয়ার্কশপ, ৩০ ডিসেম্বর ২০২৬-এর এআই আপডেট দিয়ে তৈরি।',
    portfolio: 'পোর্টফোলিও', builtBy: 'তৈরি করেছেন Isahak Ali — এআই দিয়ে আধুনিক ওয়েবসাইট বানান।',
    footNote: 'দাবি করা, রিপোর্ট করা ও অপ্রকাশিত আইটেম ল্যাবে চিহ্নিত। সংখ্যাগুলো তাদের নির্মাতা ও সূত্রের; পুরো প্রসঙ্গের জন্য সূত্রের লিংক দেখুন।',
    close: 'বন্ধ করুন',
  },
};

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Station | null>(null);
  const [modelMB, setModelMB] = useState(2600);
  const [storageGB, setStorageGB] = useState(32);
  const [speed, setSpeed] = useState(25);
  const [checked, setChecked] = useState<boolean[]>(Array(8).fill(false));
  const [faq, setFaq] = useState<number | null>(0);
  const [tokens, setTokens] = useState(0);
  const haloRef = useRef<HTMLDivElement>(null);
  const t = T[lang];
  const li = lang === 'en' ? 0 : 1;

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.lang = lang === 'en' ? 'en' : 'bn';
  }, [dark, lang]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ai-edge-lab-checklist');
      if (saved) setChecked(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    let raf = 0; let x = -600; let y = -600;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        if (haloRef.current) {
          haloRef.current.style.transform = `translate(${x - 280}px,${y - 280}px)`;
          haloRef.current.style.opacity = '1';
        }
      });
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => { window.removeEventListener('mousemove', move); if (raf) cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  const filtered = useMemo(() => STATIONS.filter(s =>
    (cat === 'all' || s.cat === cat) &&
    (s.title[0] + s.title[1] + s.summary[0] + s.summary[1]).toLowerCase().includes(q.trim().toLowerCase())
  ), [cat, q]);

  const dlSec = (modelMB * 8) / speed;
  const dlText = dlSec < 60 ? `${Math.ceil(dlSec)}s` : dlSec < 3600 ? `${(dlSec / 60).toFixed(1)} min` : `${(dlSec / 3600).toFixed(1)} h`;
  const share = (modelMB / 1024 / storageGB) * 100;
  const leftGB = Math.max(0, storageGB - modelMB / 1024);
  const per10 = Math.floor(10240 / modelMB);
  const verdictIdx = share > 60 || dlSec > 7200 ? 4 : share > 25 || dlSec > 1800 ? 3 : share > 10 || dlSec > 600 ? 2 : share > 2 || dlSec > 120 ? 1 : 0;

  const score = checked.filter(Boolean).length;
  const scorePct = Math.round((score / checked.length) * 100);
  const toggleCheck = (i: number) => {
    const next = checked.map((c, j) => (j === i ? !c : c));
    setChecked(next);
    try { localStorage.setItem('ai-edge-lab-checklist', JSON.stringify(next)); } catch {}
  };

  const playTokens = () => {
    setTokens(0);
    const start = performance.now();
    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      setTokens(Math.min(345, Math.floor(elapsed * 114.9)));
      if (elapsed < 3) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const navIds = ['stations', 'pocket-fit', 'compare', 'checklist', 'timeline', 'reality', 'faq'];
  const catLabel = (id: string) => { const c = CATS.find(x => x[0] === id)!; return lang === 'en' ? c[1] : c[2]; };
  const barWidths = [1.5, 77, 100, 100];

  return (
    <div>
      <div className="halo" ref={haloRef} aria-hidden="true" />
      <header className="nav">
        <div className="wrap">
          <div className="navin">
            <a className="logo" href="#top">
              <span className="logoMark"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.2"/></svg></span>
              <span>{lang === 'en' ? 'AI Edge Lab' : 'এআই এজ ল্যাব'}<small>{lang === 'en' ? 'Pocket Intelligence Workshop' : 'পকেট ইন্টেলিজেন্স ওয়ার্কশপ'}</small></span>
            </a>
            <nav className="links">
              {t.nav.map((n, i) => <a key={n} href={`#${navIds[i]}`}>{n}</a>)}
            </nav>
            <div className="controls">
              <button className="pill" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label="Language">{lang === 'en' ? 'বাংলা' : 'English'}</button>
              <button className="pill" onClick={() => setDark(!dark)} aria-label="Theme">{dark ? (lang === 'en' ? 'Light' : 'লাইট') : (lang === 'en' ? 'Dark' : 'ডার্ক')}</button>
              <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
            </div>
          </div>
          <nav className={`mobileMenu ${menu ? 'open' : ''}`}>
            {t.nav.map((n, i) => <a key={n} href={`#${navIds[i]}`} onClick={() => setMenu(false)}>{n}</a>)}
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <div className="hero">
          <div className="heroGrid">
            <div>
              <span className="eyebrow">{t.eyebrow}</span>
              <h1>{t.h1a} <span className="grad">{t.h1b}</span></h1>
              <p className="lede">{t.lede}</p>
              <div className="ctaRow">
                <a className="btn" href="#stations">{t.cta1} →</a>
                <a className="btn ghost" href="#pocket-fit">{t.cta2}</a>
              </div>
              <div className="heroStats">
                {t.stats.map(s => <div className="stat" key={s[1]}><b>{s[0]}</b><span>{s[1]}</span></div>)}
              </div>
            </div>
            <div className="heroPhoto">
              <img src={U('photo-1512941937669-90a1b58e7e9c')} alt={lang === 'en' ? 'A smartphone in hand — where on-device AI now runs' : 'হাতে স্মার্টফোন — যেখানে এখন ডিভাইসের এআই চলে'} />
              <div className="heroCard"><p><b>{t.heroCap}</b>{t.heroCapP}</p></div>
            </div>
          </div>
        </div>

        <div className="brief">
          <h2>{t.briefH}</h2>
          <div className="briefGrid">
            {t.brief.map(b => <div key={b[0]}><b>{b[0]}</b><p>{b[1]}</p></div>)}
          </div>
        </div>

        <section id="stations">
          <div className="secHead">
            <span className="kicker">{t.stationsK}</span>
            <h2>{t.stationsH}</h2>
            <p>{t.stationsP}</p>
          </div>
          <div className="toolbar">
            {CATS.map(c => (
              <button key={c[0]} className={`chip ${cat === c[0] ? 'on' : ''}`} onClick={() => setCat(c[0])}>
                {lang === 'en' ? c[1] : c[2]}
              </button>
            ))}
            <label className="search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <input value={q} onChange={e => setQ(e.target.value)} placeholder={t.searchPh} aria-label={t.searchPh} />
            </label>
          </div>
          {filtered.length === 0 ? <div className="empty">{t.noRes}</div> : (
            <div className="grid">
              {filtered.map(s => (
                <button className="card" key={s.id} onClick={() => setOpen(s)}>
                  <img src={s.img} alt="" loading="lazy" />
                  <div className="cardBody">
                    <div className="tagRow">
                      <span className="tag">{catLabel(s.cat)}</span>
                      <span className="tag status">{t.status[s.status]}</span>
                    </div>
                    <h3>{s.title[li]}</h3>
                    <p>{s.summary[li]}</p>
                    <div className="cardFoot"><span>{SRC[s.src].name} · {SRC[s.src].date}</span><span>{t.open} →</span></div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        <section id="pocket-fit">
          <div className="secHead">
            <span className="kicker">{t.calcK}</span>
            <h2>{t.calcH}</h2>
            <p>{t.calcP}</p>
          </div>
          <div className="panel">
            <div className="calcGrid">
              <div>
                <p style={{ fontWeight: 750, marginBottom: 8 }}>{t.presets}</p>
                <div className="presetRow">
                  <button className="chip" onClick={() => setModelMB(38)}>TinyASR · 38 MiB</button>
                  <button className="chip" onClick={() => setModelMB(2000)}>Marlin-4B mobile · 2.0 GB</button>
                  <button className="chip" onClick={() => setModelMB(2600)}>Gemma 4 / Marlin-4B · 2.6 GB</button>
                </div>
                <div className="sliderRow">
                  <label>{t.modelSize}<output>{modelMB >= 1024 ? `${(modelMB / 1024).toFixed(2)} GB` : `${modelMB} MB`}</output></label>
                  <input type="range" min={30} max={3000} step={10} value={modelMB} onChange={e => setModelMB(+e.target.value)} aria-label={t.modelSize} />
                </div>
                <div className="sliderRow">
                  <label>{t.storage}<output>{storageGB} GB</output></label>
                  <input type="range" min={8} max={512} step={4} value={storageGB} onChange={e => setStorageGB(+e.target.value)} aria-label={t.storage} />
                </div>
                <div className="sliderRow">
                  <label>{t.speed}<output>{speed} Mbps</output></label>
                  <input type="range" min={1} max={200} step={1} value={speed} onChange={e => setSpeed(+e.target.value)} aria-label={t.speed} />
                </div>
              </div>
              <div className="result">
                <h3>{t.resultH}</h3>
                <div className="resultGrid">
                  <div><b>{dlText}</b><span>{t.dlTime}</span></div>
                  <div><b>{share.toFixed(1)}%</b><span>{t.share}</span></div>
                  <div><b>{leftGB.toFixed(1)} GB</b><span>{t.left}</span></div>
                  <div><b>{per10}</b><span>{t.perDay}</span></div>
                </div>
                <div className="meter" aria-hidden="true"><i style={{ width: `${Math.min(100, share)}%` }} /></div>
                <div className="verdict">{t.verdicts[verdictIdx]}</div>
              </div>
            </div>
          </div>
        </section>

        <section id="compare">
          <div className="secHead">
            <span className="kicker">{t.compareK}</span>
            <h2>{t.compareH}</h2>
            <p>{t.compareP}</p>
          </div>
          <div className="panel">
            <div className="bars">
              {t.bars.map((b, i) => (
                <div className="barRow" key={b[0]}>
                  <div><b>{b[0]}</b><small>{b[1]}</small></div>
                  <div className="barTrack"><div className="barFill" style={{ width: `${barWidths[i]}%` }} /></div>
                  <div className="barVal">{b[2]}</div>
                </div>
              ))}
            </div>
            <p className="note">{t.compareNote}</p>
            <div className="tokenBox">
              <h3 style={{ marginBottom: 6 }}>{t.tokenH}</h3>
              <p>{t.tokenP}</p>
              <div className="ctaRow" style={{ marginTop: 14 }}>
                <button className="btn" onClick={playTokens}>{t.tokenBtn}</button>
                <span style={{ alignSelf: 'center', fontWeight: 850, color: 'var(--amber)' }}>{tokens} {t.tokenCount}</span>
              </div>
              <div className="tokenStream" aria-live="polite">{'▮'.repeat(Math.min(220, tokens)) || '—'}</div>
            </div>
          </div>
        </section>

        <section id="checklist">
          <div className="secHead">
            <span className="kicker">{t.checkK}</span>
            <h2>{t.checkH}</h2>
            <p>{t.checkP}</p>
          </div>
          <div className="checkGrid">
            <div>
              {t.checks.map((c, i) => (
                <button key={c[0]} className={`checkItem ${checked[i] ? 'done' : ''}`} onClick={() => toggleCheck(i)} aria-pressed={checked[i]}>
                  <span className="box">{checked[i] ? '✓' : ''}</span>
                  <span><b>{c[0]}</b><span>{c[1]}</span></span>
                </button>
              ))}
            </div>
            <div className="panel scoreCard">
              <h3>{t.scoreH}</h3>
              <div className="scoreRing" style={{ ['--p' as string]: scorePct }}><i>{scorePct}%</i></div>
              <p style={{ color: 'var(--muted)' }}>{t.scoreMsgs[scorePct >= 100 ? 3 : scorePct >= 62 ? 2 : scorePct >= 37 ? 1 : 0]}</p>
              <div className="ctaRow" style={{ justifyContent: 'center' }}>
                <button className="btn ghost" onClick={() => { const n = Array(8).fill(false); setChecked(n); try { localStorage.setItem('ai-edge-lab-checklist', JSON.stringify(n)); } catch {} }}>{t.reset}</button>
              </div>
            </div>
          </div>
        </section>

        <section id="timeline">
          <div className="secHead">
            <span className="kicker">{t.tlK}</span>
            <h2>{t.tlH}</h2>
          </div>
          <div className="timeline">
            {t.timeline.map(x => (
              <div className="tlItem" key={x[1]}><time>{x[0]}</time><b>{x[1]}</b><p>{x[2]}</p></div>
            ))}
          </div>
        </section>

        <section id="reality">
          <div className="secHead">
            <span className="kicker">{t.realK}</span>
            <h2>{t.realH}</h2>
            <p>{t.realP}</p>
          </div>
          <div className="tableWrap">
            <table>
              <thead><tr><th>{t.thItem}</th><th>{t.thStatus}</th><th>{t.thMeaning}</th></tr></thead>
              <tbody>
                {t.reality.map(r => (
                  <tr key={r[0]}><td><b>{r[0]}</b></td><td><span className={`badge b-${r[1]}`}>{t.status[r[1]]}</span></td><td>{r[2]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="faq">
          <div className="secHead">
            <span className="kicker">{t.faqK}</span>
            <h2>{t.faqH}</h2>
          </div>
          {t.faqs.map((f, i) => (
            <div className="faqItem" key={f[0]}>
              <button className="faqQ" onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>
                <span>{f[0]}</span><span>{faq === i ? '−' : '+'}</span>
              </button>
              {faq === i && <div className="faqA">{f[1]}</div>}
            </div>
          ))}
        </section>

        <section id="sources">
          <div className="secHead">
            <span className="kicker">{t.srcK}</span>
            <h2>{t.srcH}</h2>
            <p>{t.srcP}</p>
          </div>
          <div className="srcGrid">
            {(Object.keys(SRC) as (keyof typeof SRC)[]).map((k, i) => (
              <div className="srcCard" key={k}>
                <b>{SRC[k].name}</b>
                <p>{SRC[k].date} — {t.srcCards[i][0]}</p>
                <a href={SRC[k].url} target="_blank" rel="noreferrer">{t.visit} →</a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="footGrid">
            <div style={{ maxWidth: 420 }}>
              <b style={{ fontSize: '1.15rem', color: '#fff' }}>{lang === 'en' ? 'AI Edge Lab' : 'এআই এজ ল্যাব'}</b>
              <p style={{ color: '#cbd5e1', marginTop: 6 }}>{t.footTag}</p>
              <p style={{ color: '#94a3b8', marginTop: 10, fontSize: '.9rem' }}>{t.builtBy}</p>
            </div>
            <nav className="footLinks">
              <a href="https://isahak-ali-dev.netlify.app/" target="_blank" rel="noreferrer">{t.portfolio}</a>
              <a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">LinkedIn</a>
            </nav>
          </div>
          <div className="footNote">{t.footNote}</div>
        </div>
      </footer>

      {open && (
        <div className="overlay" onClick={() => setOpen(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={open.title[li]}>
            <button className="closeBtn" onClick={() => setOpen(null)} aria-label={t.close}>✕</button>
            <img src={open.img} alt="" />
            <div className="modalBody">
              <div className="tagRow">
                <span className="tag">{catLabel(open.cat)}</span>
                <span className="tag status">{t.status[open.status]}</span>
              </div>
              <h3>{open.title[li]}</h3>
              <p>{open.detail[li]}</p>
              <div className="facts">
                {open.facts.map(f => (
                  <div className="fact" key={f[0]}><b>{lang === 'en' ? f[0] : f[1]}</b>{lang === 'en' ? f[2] : f[3]}</div>
                ))}
              </div>
              <p style={{ fontSize: '.9rem' }}>
                {t.source}: <b>{SRC[open.src].name}</b> · {SRC[open.src].date} ·{' '}
                <a href={SRC[open.src].url} target="_blank" rel="noreferrer">{t.readSource} →</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
