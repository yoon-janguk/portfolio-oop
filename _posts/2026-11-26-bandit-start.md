---
layout: post
title: "Bandit 시작하기: SSH 접속"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 0
permalink: /blog/linux/bandit/start/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The goal of this level is for you to log into the game using SSH. The host to which you need to connect is **bandit.labs.overthewire.org**, on port 2220. The username is **bandit0** and the password is **bandit0**. Once logged in, go to the [Level 1](https://overthewire.org/wargames/bandit/bandit1.html) page to find out how to beat Level 1.sd

### How to solve

- SSH
    - secure shell의 약자로 원격 장치에 로그인 하고 명령을 내리기 위한 프로그램
    - 불안정한 네트워크에서 서로 믿을 수 없는 두 장치가 안전하게 암호화된 소통을 할 수 있도록 제공하고자 만들어짐
    - 인터넷에 있는 Unix system에 연결할때는 나의 비밀번호나 데이터를 보안적으로 암호화 하는것이 중요하다. 이를 쉽게 해주는 것이 ssh client를 사용하는것이다. windows에는 이를 설치해 줘야 하지만 맥os와 리눅스에는 이미 설치가 되어 있다. ssh는 기존 터미널과 큰 차이가 없기 때문에 쉽게 사용할 수 있다.
    - ssh 사용 방법은 shell에 ssh + [user@] + [hostname or url] + [-p + 포트번호]이다.
    - ssh 관련 command → [https://manpages.ubuntu.com/manpages/noble/man1/ssh.1.html](https://manpages.ubuntu.com/manpages/noble/man1/ssh.1.html)

### Helpful Reading Material

about ssh → https://en.wikipedia.org/wiki/Secure_Shell

how to use ssh → [https://www.wikihow.com/Use-SSH](https://www.wikihow.com/Use-SSH)
