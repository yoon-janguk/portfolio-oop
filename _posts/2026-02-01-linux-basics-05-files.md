---
layout: post
title: "05. File"
date: 2026-02-01
categories: [Linux]
series: linux-basics
lesson_order: 5
permalink: /blog/linux/basics/files/
---

## Text Editor Vi

- vi + (file name) 명령어를 통해서 진입
- 입력 모드, 명령 모드 두가지 모드 존재
    1. 입력모드 → i로 진입
    한글은 지원 하지 않는다
    2. 명령모드 → ESC로 진입
    :w + (title) → 저장 명령어
    :q → vi 종료 명령어
    :wq → 동시 사용 가능
- vi 명령어
    - /원하는 글자 → 단어 찾기 기능
    (n, shift n 을 통해서 다음,이전 단어로 이동 가능)
    - :줄 번호 → 줄 번호로 커서 이동
    - dd → 커서가 있는 줄 삭제
    - 숫자 누르고 dd → 커서가 있는 줄부터 숫자번째 줄까지 삭제

## 파일 확인

- cat 명령어를 통해서 안에 있는 내용 확인 가능
- file 명령어를 통해서 파일 확장자 확인 가능
ELF 확장자는 exe와 같은 실행 파일
- more 명령어를 통해 긴 파일 확인
- 

## copy

- cp 명령어를 통해서 복사
cp [file name]  [location]
- location/새로운 이름을 통해서 새로운 이름으로 복사 가능
- 디렉토리와 파일 복사는 같은 방법
하지만 디렉토리는 -r option 필요

## remove

- rm 명령어를 통해서 삭제
- -r : 디렉토리 삭제
- -f : 강제 삭제

## move

- 파일 이동은 파일 복사 후 원하는 위치로 붙혀넣기 → 원래 위치에 있는 파일 삭제의 과정으로 진행
- 이 과정을 간단하게 해주는 mv 명령어
- mv 명령어를 통해서 이름 변경도 가능
