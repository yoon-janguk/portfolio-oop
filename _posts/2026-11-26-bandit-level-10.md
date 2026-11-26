---
layout: post
title: "Bandit Level 10 → 11"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 11
permalink: /blog/linux/bandit/level-10/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in the file **data.txt**, which contains base64 encoded data

### How to solve

- data.txt 파일안에 base64로 인코딩된 데이터를 포함한 내용이 비밀번호라고 한다.
data.txt 파일을 확인해보니 긴 문자열 하나가 있는 것을 확인하였는데 base64가 무엇인지 학습이 필요해보인다.

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

- Base64
    - base64는 binary를 text로 바꾸는 인코딩틀이다.
    - 이진 데이터를 64개로 제한된 64개의 문자로 표현하는 방식으로 구체적으로 말하면 이진 데이터는 한번에 6비트를 차지하는데 이 6비트를 64개의 문자중 하나에 연결하는 방식이다.
    - 데이터를 보안 처리 하거나 처리 속도 향상, 저장공간 확보를 위해서 base64를 이용한다
    - 문자를 아스키코드로 변환 후 아스키 코드에 해당하는 숫자를 이진수로 만들고 이 이진수를 6개씩 끊어서 해당하는 문자에 연결하는 방식으로 진행 된다. 근데 항상 딱 맞게 끈어지는 것은 아니기 때문에 이 경우 padding 문자인 “=”를 넣어서 맞춰준다

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

- base64의 패딩 문자인 “=”으로 끝나는 것을 보아 base64방식으로 인코딩 된 문자라는 것을 확인 할 수 있다.
- 명령어를 통해서 디코딩 해보면 비밀번호가 나오게 된다.

### Helpful Reading Material

base64 → [https://en.wikipedia.org/wiki/Base64](https://en.wikipedia.org/wiki/Base64)
