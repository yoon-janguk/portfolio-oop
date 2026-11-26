---
layout: post
title: "Bandit Level 6 → 7"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 7
permalink: /blog/linux/bandit/level-06/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored **somewhere on the server** and has all of the following properties:

- owned by user bandit7
- owned by group bandit6
- 33 bytes in size

### How to solve

- server 안에 있는 파일중 아래 3가지 조건을 만족 하는 파일에 비밀번호 존재
    1. user 이름은 bandit7
    2. group 이름은 bandit6
    3. 파일 size는 33byte
- 최상위 디렉토리에서 find 명령어 이용한 파일 탐색
find / -user bandit7 -group bandit6 -size 33c
- 파일 탐색을 진행하면 모든 파일을 탐색하며 위 조건이 부합하는지를 확인하는데 이때 부합하지 않는 파일에 대해서 에러 메시지 표현
해당 내용이 너무 많아 파일을 찾기 힘들기 때문에 redirection을 통해서 에러 메세지는 /dev/null 파일로 이동
find / -user bandit7 -group bandit6 -size 33c 2> /dev/null

### Helpful Reading Material
