---
layout: post
title: "Bandit Level 22 → 23"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 23
permalink: /blog/linux/bandit/level-22/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

A program is running automatically at regular intervals from **cron**, the time-based job scheduler. Look in **/etc/cron.d/** for the configuration and see what command is being executed.

**NOTE:** Looking at shell scripts written by other people is a very useful skill. The script for this level is intentionally made easy to read. If you are having problems understanding what it does, try executing it to see the debug information it prints.

문제 해석 : 어떤 프로그램이 cron에 의해서 일정한 시간 간격으로 자동 실행 되고 있다. 여기서 cron은 시간을 기반 작업 스케줄러이다. 설정이나 어떤 명령이 실행 되고 있는지를 보기 위해서 /etc/cron.d/를 찾아 보아라. 

노트: 다른 사람에 의해 작성된 쉘 스크립트를 보는것은 매우 도움이 되는 스킬이다. 이 레벨의 스크립트는 의도적으로 읽기 쉽게 만들어졌다. 이게 무엇인지 이해하는데 어려움을 겪는다면 그것이 출력하는 디버그 정보를 보기 위해 실행해보아라

### How to solve

- /etc/cron.d에 있는 cronjob_bandit23 파일을 열어보니 cronjob_bandit23.sh 파일을 1분마다 bandit23의 권한으로 실행하고 있는 것을 확인 할 수 있다.
    - cron 문법 → * * * * * (실행 권한) (실행 파일)
- cronjob_bandit23.sh 파일을 한줄씩 분석해보면
    - myname=$(whoami) → 
    변수 myname에 whoami를 실행한 결과(cron 실행권한인 bandit23)를 저장
    - mytarget=$(echo I am user $myname | md5sum | cut -d ' ' -f 1) →
    변수 mytarget에 “I am user $myname(bandit23)” 을 md5 방식으로 해시화 하고 공백을 기준으로 문자열을 잘라 첫번째 값을 저장한다.
        - md5는 해시 방식인데 해시란 값을 하나의 정해진 문자열로 변경하는 방식이다. 즉 기존의 값이 사람이라면 이 사람을 구분하기 위한 지문이 해시라고 볼 수 있다. 복잡한 수학 공식을 거쳐서 만들어지며 암호화랑 달리 복원이 불가능 하다는 특징이 있다. 따라서 암호화보다는 이 값이 내가 원하는 값이 맞는지 중간에 변경되지는 않았는지를 확인하기 위해 해시를 주로 사용한다.  md5는 그 방식중에 하나이지만 서로 다른 두 값이 같은 해시를 가질 수 도 있다는 오류가 발생하여 요즘에는 다른 방식이 사용되고 있다.
        - cut 명령어는 문자열을 자를 때 사용하며 -d 옵션은 delimiter(구분자)를 의미하고 -f는 field(필드) 몇번째 값을 가져올건지 의미한다.
    - cat /etc/bandit_pass/$myname > /tmp/$mytarget →
    bandit23을 출력한 결과를 위에서 만든 mytarget을 이름으로 하는 파일에 저장한다.
- 따라서 “I am user bandit23”을 해시화 하고 여기에서 공백을 기준으로 구분한 첫번째 값을 찾은 뒤 /tmp에 있는 해당 파일을 열어보면 다음 단계로 넘어가는 비밀번호를 확인 할 수 있다.

### Helpful Reading Material
