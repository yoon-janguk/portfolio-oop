---
layout: post
title: "Bandit Level 21 → 22"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 22
permalink: /blog/linux/bandit/level-21/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

A program is running automatically at regular intervals from **cron**, the time-based job scheduler. Look in **/etc/cron.d/** for the configuration and see what command is being executed.

문제 해석 : 어떤 프로그램이 cron에 의해서 일정한 시간 간격으로 자동 실행 되고 있다. 여기서 cron은 시간을 기반 작업 스케줄러이다. 설정이나 어떤 명령이 실행 되고 있는지를 보기 위해서 /etc/cron.d/를 찾아 보아라.

### How to solve

- cron이 뭔지 자세하게 알아보면 정해진 시간에 자동으로 명령어(프로그램)을 실행해주는 스케쥴러이다.
cron의 구조는 etc/crontab/에 전체 시스템용 설정, /etc/cron.d/에 프로그램별 cron 설정파일, crontab -e에 사용자 개인 예약 설정을 할 수 있도록 되어 있다.
cron 파일의 기본 문법은  “* * * * * 실행 파일” 인데 여기서 *은 순서대로 분,시간,일,월,요일을 나타낸다.
- 우리가 접속한 bandit 서버의 cron.d를 살펴보면 여러 파일들과 함께 다음 레벨과 관련있는 ./cronjob_bandit22 를 찾을 수 있고 해당 파일을 열어보면 cronjob_bandit22.sh 스크립트 파일이 1초에 한번씩 실행되고 이에 대한 결과와 발생한 오류를 /dev/null(버리지는 값) 으로 보내는 것일 확인 할 수 있다.
- cronjob_bandit22.sh 파일을 열어보면 /tmp/t7O6lds9S0RqQh9aMcz6ShpAoZKF7fgv 파일의 권한을 644로 변경 하고 bandit22에 대한 비밀번호를 해당 파일에 저장 하는 스크립트라는 것을 확인 할 수 있고 따라서 /tmp/t7O6lds9S0RqQh9aMcz6ShpAoZKF7fgv를 열어보면 다음 단계로 넘어가는 비밀번호를 확인 할 수 있다.

### Helpful Reading Material
