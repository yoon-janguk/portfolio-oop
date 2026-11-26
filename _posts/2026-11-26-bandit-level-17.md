---
layout: post
title: "Bandit Level 17 → 18"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 18
permalink: /blog/linux/bandit/level-17/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

There are 2 files in the homedirectory: **passwords.old and passwords.new**. The password for the next level is in **passwords.new** and is the only line that has been changed between **passwords.old and passwords.new
NOTE: if you have solved this level and see ‘Byebye!’ when trying to log into bandit18, this is related to the next level, bandit19**

### How to solve

- 홈디렉토리에 .old 파일과 .new 파일 두개의 파일이 존재하는데 .old에서 .new로 달라진 한줄이 비밀번호 이다. 이를 찾기 위해서 diff 명령어를 사용하면 된다
    - diff file1 file2
        - <는 file1에만 있는 내용 / >는 file2에만 있는 내용이다.
        - -u 옵션 사용시 추가된 내용 + 빠진 내용 - 로 조금 더 보기 쉽게 해준다
        - -y 옵션 사용시 나란히 놓고 비교
        - -w 옵션 사용시 띄어쓰기 무시하고 비교
        - -r 옵션 사용시 디렉토리 비교

### Helpful Reading Material
