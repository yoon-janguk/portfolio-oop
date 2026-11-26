---
layout: post
title: "Bandit Level 20 → 21"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 21
permalink: /blog/linux/bandit/level-20/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

There is a setuid binary in the homedirectory that does the following: it makes a connection to localhost on the port you specify as a commandline argument. It then reads a line of text from the connection and compares it to the password in the previous level (bandit20). If the password is correct, it will transmit the password for the next level (bandit21).

### How to solve

- 홈 디렉토리에 위치한 setuid 이진 파일은 내가 명령어 인자로 지정한 포트에 연결을 만든다. 그리고 텍스트를 읽는데 이전 레벨의 비밀번호와 비교하고 일치한다면 다음 비밀번호를 보내주게 된다.
- 홈 디렉토리에 있는 파일을 실행해보면 문제에 있는것과 비슷하게 해당 명령어를 사용하는 방법이 나오는데 즉 localhost의 특정 포트에 해당 명령어를 통해서 연결해야 한다는 뜻이다.
- 여기서 어떤 포트에 연결해야 할지 고민을 했는데 문제에서 특정 포트에 대한 조건이 없기 때문에 아무 포트나 연결 하면 된다는 것을 확인하였다.
    - 내가 지금 접속해있는 서버의 포트를 열어서 연결하면 되는것인데 기존에 썼던 nc 명령어를 사용하면 열 수 있다. 단순히 nc를 사용하면 내가 원하는 서버에 연결하는(내가 클라이언트가 되는) 용도로 사용되지만 -l(listen) 옵션을 사용하면 내가 서버가 되는 용도로 사용할 수 있다. 따라서 내가 특정 포트를 열어 놓고 서버로써 기다릴 수 있다는 것이다.
- 이제 내가 열어놓은 포트로 홈디렉토리에 있는 프로그램을 접속하면 되는데 터미널을 하나 더 열어도 되지만 screen 명령어를 사용하면 새로운 세션과 윈도우를 열어서 작업이 가능하다. 1번 윈도우에서 nc를 통해서 서버 포트를 오픈하고 2번 윈도우에서 suconnect 명령어를 통해서 해당 포트에 연결한뒤 전 단계의 비밀번호를 보내면 다음 단계로 넘어가는 비밀번호가 돌아오게 된다.

### Helpful Reading Material
