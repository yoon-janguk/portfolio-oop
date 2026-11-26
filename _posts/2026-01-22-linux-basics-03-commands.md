---
layout: post
title: "03. Commend"
date: 2026-01-22
categories: [Linux]
series: linux-basics
lesson_order: 3
permalink: /blog/linux/basics/commands/
---

## CLI

- 운영체제가 명령을 받아 드리는 방법 2가지
    1. GUI 방식 (Grphic User Interface)
        - 일반적인 윈도우를 다루는 방식으로 마우스를 이용해서 명령을 내리는 방식
        - 화면에 보이는 내용을 직관적으로 움직여서 명령을 내린다
    2. CLI 방식 (Commend Line Interface)
        - 글씨, 명령어를 통해서 명령을 내리는 방식
    
    window는 GUI 기반, linux는 CLI 기반의 운영체제, 하지만 두개 모두 가능함
    
    하지만 CLI를 통한 명령이 더욱 빠르고 컴퓨터가 인식하는 속도도 빠르기 때문에 CLI 학습
    

## Shell

- shell이란 사람의 명령을 받아드리는 창구 → shell의 종류는 매우 많고 칼리 리눅스에서는 Z shell 사용
- Terminal Emulator에서 zsh이 실행 → zsh를 통해서 운영체제에게 명령어를 내림
- PID란 process id 운영체제에서 프로세스를 관리할때 숫자 번호를 통해 관리 → 이 번호가 PID
- PPID란 parent pid  즉 이 프로세스를 실행시킨 pid를 의미
- zsh의 ppid가 1613인것을 통해 qterminal에서 zsh가 실행 된것 확인

![학습 실습 화면]({{ '/assets/images/linux-basics/03-1.png' | relative_url }})

## 명령어 구조

- 명령어는 3가지 파트로 이루어짐
    1. 명령어 ex) ifconfig, id
    2. 전달 인자(Argument) → 명령어에 전달해주는 데이터
        - 복사하라는 명령을 내릴때 어떤 파일을 파일을 복사할지 알려주는 과정에서 어떤 파일이 전달 인자
        - 명령어마다 전달인자 차이 존재
    3. 옵션
        - 명령어에 상세하게 내려주는 또다른 명령
        - -h 옵션을 통해서 사용할수 있는 옵션 확인 가능
