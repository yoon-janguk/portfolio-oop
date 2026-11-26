---
layout: post
title: "Bandit Level 24 → 25"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 25
permalink: /blog/linux/bandit/level-24/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

A daemon is listening on port 30002 and will give you the password for bandit25 if given the password for bandit24 and a secret numeric 4-digit pincode. There is no way to retrieve the pincode except by going through all of the 10000 combinations, called brute-forcing.

You do not need to create new connections each time

문제 해석 : 백그라운드 프로그램인 “daemon”이 포트 30002에서 대기하고 있고 만약 너가 bandit24의 비밀번호와 4자리 십진수 비밀 코드를 주면 25단계의 비밀번호를 너에게 돌려줄 것이다. 이 비밀 코드를 알아내는 방법은 브루트포싱이라고 불리는 10000가지의 조합을 모두 실행하는것 뿐이다. 
너는 매번 새로 연결할 필요가 없다.

### How to solve

- nc를 통해서 포트 30002와 연결한 뒤 현재 단게로 오는 비밀번호와 브루트 포스 방식을 통해서 알아낸 4자리 핀코드를 해당 포트에 전송해야 한다.
- 처음에 먼저 포트에 연결 한 이후 for문을 통해서 반복하며 핀코드를 보내려고 하였으나 nc를 통해서 연결한 포트에서는 bash에서 실행되는 for문을 실행할 수 없고 텍스트만 전송할 수 있다는 것을 확인하였다.
- 따라서 쉘에서 먼저 for문을 돌면서 보내야 할 텍스트를 생성하고 pipe를 통해서 nc에 보내주면 되는데 아래 명령어로 실행하면 된다.

```bash
for i in {0000..9999}
do
	echo "bandit24비밀번호 $i"
done | nc localhost 30002 | grep -v "Wrong"
"grep 명령어는 없어도 비밀번호 확인이 가능하지만 Wrong password라는 답변이 너무 많아 비밀번호를 확인
하기 어렵기 때문에 -v(제거) 옵션을 통해서 정답만 바로 확인 할 수 있도록 했다."
```

### Helpful Reading Material
