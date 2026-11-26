---
layout: post
title: "Bandit Level 7 → 8"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 8
permalink: /blog/linux/bandit/level-07/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in the file **data.txt** next to the word **millionth**

### How to solve

- 비밀번호는 data.txt 파일안에 내용중 millionth라는 단어 옆에 숨겨져 있다
cat 명령어를 통해서 data.txt 파일 확인 해본 결과 엄청나게 많은 단어와 비밀번호의 조합이 만들어 져있는것을 확인할 수 있다.

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

- 이중에서 millionth를 찾기 위해 grep 명령어를 사용하였다
    - grep [pattern] [file] 명령을 통해서 파일 안에서 원하는 패턴만 찾아서 출력이 가능하다

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

### Helpful Reading Material
