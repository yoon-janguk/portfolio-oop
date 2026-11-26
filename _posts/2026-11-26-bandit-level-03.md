---
layout: post
title: "Bandit Level 3 → 4"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 4
permalink: /blog/linux/bandit/level-03/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in a hidden file in the **inhere** directory.

### How to solve

- inhere 디렉토리 내부에 단순 ls명령어 확인시 0개의 파일 확인
하지만 숨겨진 파일도 확인 할 수 있는 -a(all) 옵션과 함께 사용시 보이는 …Hiding-From-You 파일 존재
cat …Hiding-From-You 명령어로 비밀번호 확인
- password → [비밀번호 비공개]

### Helpful Reading Material
