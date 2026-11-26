---
layout: post
title: "Bandit Level 4 → 5"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 5
permalink: /blog/linux/bandit/level-04/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in the only human-readable file in the **inhere** directory. Tip: if your terminal is messed up, try the “reset” command.

### How to solve

- inhere 디렉토리 내부에 파일 10개 존재
첫번째 파일을 열어보니 사람이 읽을 수 없는 문자로 구성
- file 명령어를 통해서 text로 이루어진 파일 탐색 → file ./*

### Helpful Reading Material
