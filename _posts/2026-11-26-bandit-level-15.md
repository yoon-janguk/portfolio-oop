---
layout: post
title: "Bandit Level 15 → 16"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 16
permalink: /blog/linux/bandit/level-15/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level can be retrieved by submitting the password of the current level to **port 30001 on localhost** using SSL/TLS encryption.
**Helpful note: Getting “DONE”, “RENEGOTIATING” or “KEYUPDATE”? Read the “CONNECTED COMMANDS” section in the manpage.**

### How to solve

- 이 문제는 전 문제와 비슷하게 30001 포트로 비밀번호를 보내야 하는 문제인데 14번 문제와의 차이점은 통신을 암호화 해주는 ssl,tls 프로토콜을 사용해야 하는다는 것이다.
    - TLS는 transport layer security의 약자로 데이터 전송 계층에서 데이터를 암호화 해주는 역할을 한다
    - SSL은 TLS의 구버전 느낌이고 secure socket layer는 데이터 암호화, 무결성, 사용자 인증을 하던 보안 프로토콜이었으나 현재는 보안 취약점이 발견되어 현재는 사용되지 않고 있다.
- TLS를 사용하여 통신하기 위해서는 TCP를 이용한다 TCP를 이용해서 컴퓨터간 네트워크를 연결하고 이를 통해서 이동하는 내용을 TLS 방식을 이용해 암호화한다.
    - 명령어는 openssl s_client 주소:포트 방식을 사용
- openssl 명령어는 여러 사용 방식이 있는데 s_client는 서버 연결, enc는 파일 암호화, dgst는 해시값 생성을 통한 무결성을 검증한다
- openssl을 통해서 30001포트에 접속하게 되면 여러 메시지를 확인 할 수 있는데 거기서 중요한 내용을 정리
    - connected → 성공적으로 연결
    - self-signed → 내가 요청한 서버와 올바르게 연결되었는지를 확인하기 위해 서버에서는 저장된 인증서를 제공하는데 이 인증서를 승인해주는 CA라는 곳이 있다. 하지만 이 서버는 인증을 받지 않은 인증서를 사용하고 있기 때문에 내가 나임을 증명하는 신뢰 할 수 없는 구조이다. 따라서 self-signed 에러 발생
    - 서버 소유자 : SnakeOil / 인증자 : SnakeOil인 구조
    - Protocol : 어떤 프로토콜로 연결했는지 확인 가능 TLSv1.3ㅣ
    - Cipher : 어떤 암호 체계 사용중인지 확인 가능 TLS_AES_256_GCM_SHA384

### Helpful Reading Material

- [Secure Socket Layer/Transport Layer Security on Wikipedia](https://en.wikipedia.org/wiki/Transport_Layer_Security)
- [OpenSSL Cookbook - Testing with OpenSSL](https://www.feistyduck.com/library/openssl-cookbook/online/testing-with-openssl/index.html)
