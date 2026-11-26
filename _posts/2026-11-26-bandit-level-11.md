---
layout: post
title: "Bandit Level 11 → 12"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 12
permalink: /blog/linux/bandit/level-11/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in the file **data.txt**, where all lowercase (a-z) and uppercase (A-Z) letters have been rotated by 13 positions

### How to solve

- data.txt 파일안에 있는 모든 소문자와 대문자 영어가 13 위치로 회전되어 있다고 한다
- 회전되어  있는 내용을 복원하기 위해서 tr 명령어 사용
- cat data.txt | tr ‘A-Za-z’ ‘N-ZA-Mn-za-m’

### Helpful Reading Material

rot13 ->[https://en.wikipedia.org/wiki/ROT13](https://en.wikipedia.org/wiki/ROT13)
