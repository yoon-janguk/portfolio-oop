---
layout: post
title: "Bandit Level 18 → 19"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 19
permalink: /blog/linux/bandit/level-18/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in a file **readme** in the homedirectory. Unfortunately, someone has modified **.bashrc** to log you out when you log in with SSH.

### How to solve

- 비밀번호는 홈디렉토리의 readme 파일에 있다. 하지만 누군가가 .bashrc를 수정하여 내가 ssh로그인을 할때 나를 로그아웃 시키도록 하였다.
- .bashrc 파일은 내가 bash 쉘을 실행할때 자동으로 실행되는 파일
- 쉘이란 내가 입력한 명령어를 운영체제로 전달한는 역할, 터미널은 나한테 보여지는 모습이고 안에서 구동하는 프로그램이 쉘이다.
    - bourne shell(sh) → 가장 기본이 되는 쉘로 가장 오래 되었고 거의 모든 리눅스에 존재
    - gnu bash shell → sh가 발전한 형태, 리눅스의 기본, 기능이 더 많고 안정적
    - Z shell → 사용자 친화적, 커스터마이징 가능, 편하다, 가장 강력
- 현재 설치되어있는 쉘을 보기 위해서는 cat /etc/shells 명령어 사용할 수 있지만 이 명렁어로 확인하는 쉘은 현재 내 컴퓨터에 설치되어 있는 쉘이고 내가 ssh에 접속할때 사용하는 쉘은 bandit 서버에 있는 쉘이기 때문에 해당 명령어를 통해서 확인하면 안된다.
- 내가 겪고 있는 문제는 .bashrc 파일 즉 bash shell로 인해서 발생하는 문제이기 때문에 이 쉘을 사용하지 않으면 문제 해결
    - ssh ~~ /bin/sh 명령어 이용시 sh로 연결되며 이후 readme 파일을 확인하면 비밀번호 확인 가능

### Helpful Reading Material
