---
layout: post
title: "Bandit Level 14 → 15"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 15
permalink: /blog/linux/bandit/level-14/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level can be retrieved by submitting the password of the current level to port 30000 on localhost.

### How to solve

- localhost의 30000번 포트에 14번 레벨의 비밀번호를 보내면 다음 단계 비밀번호를 얻을 수 있는 문제
- 30000번 포트와 연결하기 위해 nc(netcat) or telnet 명령어 사용
    - nc | telnet [localhost](http://localhost) 30000
- 명령어를 실행하면 대화창이 열리게 되는데 여기에 비밀번호를 보내면 다음 단계의 비밀번호가 돌아온다.
- nc,telnet은 서버에 로그인 하는것이 아닌 서버에 있는 프로그램에게 값을 보내고 응답을 받는 용도이고 ssh는 실질적으로 로그인을 하는것이기 때문에 ssh로는 풀 수 없다.
- nc와 telnet은 보안에서의 차이가 있는데 nc가 조금 더 보안이 되어 있다는 특징이 있다.

### Helpful Reading Material

- [How the Internet works in 5 minutes (YouTube)](https://www.youtube.com/watch?v=7_LPdttKXPc)
- [IP Addresses](https://computer.howstuffworks.com/web-server5.htm)
- [IP Address on Wikipedia](https://en.wikipedia.org/wiki/IP_address)
- [Localhost on Wikipedia](https://en.wikipedia.org/wiki/Localhost)
- [Ports](https://computer.howstuffworks.com/web-server8.htm)
- [Port (computer networking) on Wikipedia](https://en.wikipedia.org/wiki/Port_(computer_networking))
