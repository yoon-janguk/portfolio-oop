---
layout: post
title: "Bandit Level 5 → 6"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 6
permalink: /blog/linux/bandit/level-05/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in a file somewhere under the **inhere** directory and has all of the following properties:

- human-readable
- 1033 bytes in size
- not executable

### How to solve

- 3가지 조건을 모두 가지고 있는 파일 탐색
    1. 사람이 읽을 수 있는 파일
    2. 1033 bytes의 크기를 가지는 파일
    3. 실행할 수 없는 파일
- du 명령어 추가 내용
-b, -k, -m 옵션을 통해서 표시할 단위 지정 가능
-c, —total 옵션 사용시 명시적으로 총량 표시
- ls -l 명령어를 통해서 파일의 크기, bandit5 그룹권한으로 실행 할 수 없는 파일들 정리
file 명령어를 통해서 사람이 읽을 수 있는 text 파일을 탐색

---

- find 명령어를 통한 방법
find [파일 경로] -size [size]

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

### Helpful Reading Material
