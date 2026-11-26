---
layout: post
title: "Bandit Level 9 → 10"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 10
permalink: /blog/linux/bandit/level-09/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in the file **data.txt** in one of the few human-readable strings, preceded by several ‘=’ characters.

### How to solve

- data.txt 파일에서 사람이 읽을 수 있는 파일중 “=”로 시작하는 몇개의 문자열이 비밀번호이다.
- data.txt파일을 확인해본 결과  이진 파일이다. 이중에서 문자열만 뽑아내기 위해서 strings 명령어 사용

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

- strings 명령어를 통해서 뽑아낸 문자열에는 엄청나게 많은 내용이 있기 때문에 이중에서 “=” 문자를 포함한 문자열만 뽑아내기 위해서 결과를 파이프로 grep으로 넘겨준뒤 “=” 문자를 포함하고 있는 문자열을 찾아낸다

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

- 뽑아낸 문자열에서 비밀번호 확인 가능

### Helpful Reading Material
