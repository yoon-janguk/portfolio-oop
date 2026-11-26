---
layout: post
title: "Bandit Level 13 → 14"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 14
permalink: /blog/linux/bandit/level-13/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in **/etc/bandit_pass/bandit14 and can only be read by user bandit14**. For this level, you don’t get the next password, but you get a private SSH key that can be used to log into the next level. Look at the commands that logged you into previous bandit levels, and find out how to use the key for this level.

### How to solve

- 이 문제에서는 다음 단계로 넘어가는 비밀번호를 알려주지 않는다. 하지만 넘어갈수 있는 private key 제공
- 따라서 private key를 통해 로그인 하는 방식을 알아야하는데 그동안 로그인 하던 방식과 크게 다르지 않다.
    - ssh -i(private key 지정 옵션) keyfile ~~
- 이 방식을 시도하게 되면 오류가 발생하는데 그 이유는 bandit에서 localhost로의 접근을 막아놓았기 때문
    - localhost란 내가 지금 접속해 있는 컴퓨터 즉 localhost로 로그인을 시도하면 지금 접속해있는 컴퓨터 그대로 들어가겠다는 뜻이다
- 따라서 bandit 서버가 아닌 내 로컬에서 접속을 해야하는데 로컬에는 private key가 없기 때문에 복사 해와야 한다
    - scp -P 2220 bandit13@~~~org: ~/sshkey.private .(서버에 있는 파일을 내 로컬로 복사)
- 이 상태로 로그인을 시도하면 에러가 발생하는데 private key의 권한이 너무 오픈 되어 있다고 나온다.
    - chmod 600을 통해서 권한 축소
- 그 후 다시 로그인을 시도하면 figerprint관련 메시지가 뜨는데 yes를 입력하면 된다.
    - fingerprint는 이 서버가 너가 진짜 접속하려고 하는 서버가 맞는지 확인하는 역할(공개키가 압축되어있다.)
- 접속 이후 /etc/bandit_pass/bandit14파일에 비밀번호를 확인 할 수 있다.

### Helpful Reading Material

[https://help.ubuntu.com/community/SSH/OpenSSH/Keys](https://help.ubuntu.com/community/SSH/OpenSSH/Keys)
