---
layout: post
title: "Bandit Level 23 → 24"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 24
permalink: /blog/linux/bandit/level-23/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

A program is running automatically at regular intervals from **cron**, the time-based job scheduler. Look in **/etc/cron.d/** for the configuration and see what command is being executed.

**NOTE:** This level requires you to create your own first shell-script. This is a very big step and you should be proud of yourself when you beat this level!

**NOTE 2:** Keep in mind that your shell script is removed once executed, so you may want to keep a copy around…

문제 해석 : 어떤 프로그램이 cron에 의해서 일정한 시간 간격으로 자동 실행 되고 있다. 여기서 cron은 시간을 기반 작업 스케줄러이다. 설정이나 어떤 명령이 실행 되고 있는지를 보기 위해서 /etc/cron.d/를 찾아 보아라.
이번 레벨은 너에게 너의 쉘 스크립트를 만드는 것을 요구한다. 이는 크게 넘어가는 것이고 너는 너 스스로에게 뿌듯함을 느낄것이다. 너의 쉘 스크립트는 실행되면 삭제 된다는 것을 기억하고 따로 저장해두어라

### How to solve

- 크론에 의해서 자동 실행되는 cronjob_bandit24.sh 파일을 열어보면 아래 스크립트가 존재하는것을 알 수 있다.

```bash
#!/bin/bash

shopt -s nullglob
"shopt는 shell option을 변경하는 명령어 인데 -s: set(설정) -u: unset(제거) 옵션을 통해서 
사용 할 수 있고 nullglob은 *.txt를 찾을때 .txt 파일이 없다면 그냥 넘어가는 옵션이다."

myname=$(whoami)
"whoami를 실행하면 현재 내가 아닌 cron 실행 권한인 bandit24의 권한으로 실행된다."

cd /var/spool/"$myname"/foo || exit 
"~~/foo 로 이동을 시도하고 실패한다면 스크립트를 종료한다."

echo "Executing and deleting all scripts in /var/spool/$myname/foo:"
for i in * .*;
do
    if [ "$i" != "." ] && [ "$i" != ".." ];
    "~~/foo 디렉토리에 존재하는 모든 파일을 탐색하면서 파일명이 '.' '..' 가 아니라면"
    then
        echo "Handling $i"
        owner="$(stat --format "%U" "./$i")"
        "파일의 정보를 확인하는 stat 명령어를 사용하면서 포멧을 %U 즉 소유자만 표기 하도록 한다."
        if [ "${owner}" = "bandit23" ] && [ -f "$i" ]; then
            timeout -s 9 60 "./$i"
            "만약 소유자가 bandit23이고 일반 파일의 형태라면 실행한다. 하지만 만약 실행 시간이 
            60초가 넘어간다면 sigkill(강제종료) 9번 신호를 주어 종료한다"
        fi
        rm -rf "./$i"
        "현재 파일을 삭제하는데 r(재귀적으로), f(강제로) 삭제한다"
     fi
```

- 스크립트를 해석해보면 /var/spool/bandit24/foo 안에 있는 파일을 모두 실행하고 지우는 행동을 하고 있다는 것을 알 수 있는데 이를 통해서 foo안에 나의 스크립트를 작성하면 된다는 것을 알 수 있다.
- foo 안에 작성하는 스크립트를 통해서 /etc/bandit_pass/bandit24에 있는 비밀번호를 알아내면 되는데 이를 위해서는 먼저 알아낸 비밀번호를 저장할 파일을 tmp 내부에 만들어주면 된다.
    - mktemp -d를 통해서 디렉토리를 만들고 그 내부에 파일을 만든 이후 만든 디렉토리와 파일을 읽고 수정할 수 있는 권한을 bandit24(others)에게 부여한다
- 마지막으로 foo 디렉토리 내부에 nano(텍스트 편집기)를 통해서 .sh 파일을 만들고 내부에 아래 내용을 작성한 후 나와서 cron이 이 스크립트를 실행 할 수 있도록 권한을 부여해주면 된다.

```bash
#!/bin/bash

cat /etc/bandit_pass/bandit24 > /temp/만든 디렉토리/만든 파일
```

### Helpful Reading Material
