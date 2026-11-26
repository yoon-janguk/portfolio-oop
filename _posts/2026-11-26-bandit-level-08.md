---
layout: post
title: "Bandit Level 8 → 9"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 9
permalink: /blog/linux/bandit/level-08/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in the file **data.txt** and is the only line of text that occurs only once

### How to solve

- data.txt 파일안에 한번만 사용된 줄이 비밀번호이다.

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

- 이번 단계 문제를 해결하기 위해서 참고 자료인 piping and redirection에 대해서 학습
- piping and redirection
    - piping과 redirection은 리눅스에 발생하는 데이터의 흐름을 조절하여 사용가능하도록 하는 방법이다.
    데이터의 흐름은 입력, 출력, 에러로 표현할 수 있는데 이를 변경 하는 방법이다.
    - redirection
        - [command] > [file] 을 통해서 명령어의 결과를 출력하지 않고 파일에 저장 가능하다.
        저장할때는 원래 파일에 있던 내용을 삭제하고 새로운 내용을 작성하는데 이 내용을 삭제하고 싶지 않다면 “>>” 기호를 사용하면 된다.
        - [command] < [file] 을 통해서 파일에 있는 내용을 입력을 넣을수 있다. 즉 명령어에 넣을 옵션이나 파일, 패턴등의 내용을 파일에서 가져올 수 있는 것이다.
    - piping
        - piping이란 프로세스와 프로세스 사이에 데이터를 주고 받을 수 있도록 해주는 도구이다.
        - [command] | [command]로 사용하면 앞쪽 프로세스의 출력값이 뒤쪽 프로세스의 입력값으로 들어가는 형식이다.
- redirection을 이용하여 tmp 디렉토리 내부에 Mypasswd 파일에 data.txt파일을 저장한다.
- 저장된 파일에서 중복된 내용을 제거 하고자 검색 후 sort, uniq 명령어에 대해서 학습 후 이를 이용하여 중복된 내용을 제거하여 비밀번호를 알아내었다

### Helpful Reading Material

- piping and redirection → [https://ryanstutorials.net/linuxtutorial/piping.php](https://ryanstutorials.net/linuxtutorial/piping.php)
