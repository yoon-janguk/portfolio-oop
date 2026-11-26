---
layout: post
title: "07. Redirection & PIPE"
date: 2026-03-08
categories: [Linux]
series: linux-basics
lesson_order: 7
permalink: /blog/linux/basics/redirection-pipe/
---

## Data Stream

- 데이터의 흐름은 두가지 방향 존재
    1. input stream(입력) : 사람 → 운영체제 → 컴퓨터
    2. output stream(출력) : 컴퓨터 → 운영체제 → 사람
- 표준 스트림
    1. standard input stream(표준 입력)
    shell에서 입력 하는 것
    fd : 0
    2. standard output stream(표준 출력)
    shell 화면에서 확인 하는 결과
    fd : 1
    3. standard error stream(표준 에러)
    없는 명령어 작성 시 나타는 상황
    fd : 2
- file descriptor(fd)
리눅스에서는 모든 내용을 데이터를 파일이라는 개념으로 관리(심지어 입력 까지도)
file descriptor → 파일을 처리하기 위한 아이디

## Redirection

- data stream을 변경 시켜 출력으로 사용자에게 표시 되어야 할 내용이 파일로 저장 → 명령어의 결과를 파일로 저장 하고 싶을 때 사용
- [명령어] > [파일이름]
입력된 명령어에 따른 결과가 출력 되지 않고 파일을 새로 생성하며 그 파일에 결과가 저장
- [명령어] >> [파일이름]
파일의 기존 내용이 삭제 되지 않고 추가
- “>” 이전에 1이 생략된 형태
”1>” : 출력 값을 파일에 저장
”2>” : 에러 메세지를 파일에 저장
- [파일이름]을 /dev/null로 작성할 경우 결과 값이 삭제

## PIPE

- [output] | [input]
프로세스와 프로세스 사이에서 데이터를 이동 시킬 때 사용 → 프로세스의 출력을 입력으로 넘겨 주고 싶을때 사용
- ex) ifconfig | grep inet
ifconfig 명령어의 결과 값중에 inet이라는 문자가 들어간 문장만 찾아서 출력
