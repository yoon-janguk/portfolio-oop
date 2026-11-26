---
layout: post
title: "Bandit Level 16 → 17"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 17
permalink: /blog/linux/bandit/level-16/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The credentials for the next level can be retrieved by submitting the password of the current level to **a port on localhost in the range 31000 to 32000**. First find out which of these ports have a server listening on them. Then find out which of those speak SSL/TLS and which don’t. There is only 1 server that will give the next credentials, the others will simply send back to you whatever you send to it.
**Helpful note: Getting “DONE”, “RENEGOTIATING” or “KEYUPDATE”? Read the “CONNECTED COMMANDS” section in the manpage.**

### How to solve

- 현재 접속해있는 로컬 호스트의 31000번 포트부터 32000번 포트중에 열려 있는 포트를 찾고 그중에서 ssl/tls 프로토콜을 이용하는 포트를 찾아야 한다. 최종적으로 그중에서 내가 15번 문제의 비밀번호를 보냈을 때 답을 보내주는 포트는 한가지 만 존재할 것이다
- 포트를 탐색하는 명령어 nmap을 이용해야 한다. nmap(network mapper)을 이용하면 서버나 pc의 어떤 포트가 열려있는지, 어떤 서비스를 사용하는지, 어떤 운영체제로 돌아가는지 알 수 있다.
    - nmap 주소 -p 포트
    - -sV옵션을 이용하면 어떤 서비스를 사용하는지 알 수 있기 때문에 정답을 한번에 확인 할 수 있지만 오랜 시간이 소요된다
- 열려 있는 포트를 확인하면 이중에서 ssl/tls 프로토콜을 사용하는 포트를 찾아야 한다
    - for port in port1 port2 port3
        do
        echo test | openssl s_client -connect localhost:$port 2>/dev/null | head -n 3
        done
    - 서버에 임의 값인 test를 보내고 에러 메시지는 /dev/null 에 저장 출력 값은 앞에서 부터 3줄만 출력하도록 하여 connected에 성공하고 certificate chain을 보유한 포트를 찾는다
- 두개의 포트가 있어 각각 연결 한뒤 현재 비밀번호를 보내보면 하나의 포트는 내가 보낸 값을 그대로 다시 돌려주고 하나의 포트는 keyupdate가 뜨는데 이는 오류가 발생한 것이다.
    - s_client의 몇개 버전에서는 k로 시작하는 문자열을 보냈을때는 이를 내부 명령어로 인식하여 eof 신호를 보낸다고 한다. 따라서 이 eof 신호를 무시한다는 -ign_eof를  추가해서 다시 연결한 뒤 비밀번호를 전송하면 private 키를 받을 수 있고 이를 복사한 뒤 파일에 저장해서 -i 옵션으로 연결하면 성공적으로 연결을 마칠 수 있다
- 이후 /etc/bandit_pass/bandit17 파일을 열어보면 비밀번호를 확인 할 수 있다.

### Helpful Reading Material

[Port scanner on Wikipedia](https://en.wikipedia.org/wiki/Port_scanner)
