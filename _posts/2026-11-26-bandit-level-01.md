---
layout: post
title: "Bandit Level 1 → 2"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 2
permalink: /blog/linux/bandit/level-01/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in a file called **-** located in the home directory

### How to solve

- cat ./- 명령어를 통해서 -파일 안에 있는 비밀번호 확인
cat -이 안되는 이유 → 리눅스에서 “-” 기호는 표준 입력 기호로 다음에 입력 받을 명령어를 기다림
- password → [비밀번호 비공개]

### Helpful Reading Material
