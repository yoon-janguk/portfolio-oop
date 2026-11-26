---
layout: post
title: "Bandit Level 19 → 20"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 20
permalink: /blog/linux/bandit/level-19/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

To gain access to the next level, you should use the setuid binary in the homedirectory. Execute it without arguments to find out how to use it. The password for this level can be found in the usual place (/etc/bandit_pass), after you have used the setuid binary.

### How to solve

- 홈디렉토리에 있는 bandit20-do 파일을 분석해보면 권한이 s로 들어가 있는 실행 파일이라는 것을 볼 수 있다.
    - 권한 정리
    r → 읽기 권한 
    w → 쓰기 권한
    x → 실행 권한
    s → 실행자가 아닌 소유자의 권한으로 해당 파일 실행 가능
- 따라서 해당 파일을 ./bandit20-do 명령어로 실행해보면 Run a commend as another user. 즉 명령어를 다른 유저로 실행시켜준다는 것을 알 수 있다. 이 another user가 누구인지 알기 위해서 whoami와 함께 사용해보면 bandit20 권한을 부여해준다는 것을 확인 할 수 있다.
- 따라서 etc/bandit_pass 디렉토리에 있는 다음 단계의 비밀번호를 cat 명령어를 통해서 확인 하는데 앞에 bandit20-do를 붙혀주면 올바른 권한으로 실행 할 수 있다.

### Helpful Reading Material

[setuid on Wikipedia](https://en.wikipedia.org/wiki/Setuid)
