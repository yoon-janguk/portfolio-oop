---
layout: post
title: "Bandit Level 0 → 1"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 1
permalink: /blog/linux/bandit/level-00/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in a file called readme located in the home directory

### How to solve

- [ls](https://manpages.ubuntu.com/manpages/noble/man1/ls.1.html) , [cd](https://manpages.ubuntu.com/manpages/noble/man1/cd.1posix.html) , [cat](https://manpages.ubuntu.com/manpages/noble/man1/cat.1.html) , [file](https://manpages.ubuntu.com/manpages/noble/man1/file.1.html) , [du](https://manpages.ubuntu.com/manpages/noble/man1/du.1.html) , [find](https://manpages.ubuntu.com/manpages/noble/man1/find.1.html)
    - ls
    list of directory contents
    ls [options] [file]
    - cd
    change the working directory
    cd [options] [file]
    - cat
    concatenate files and print on the standard output
    cat [options] [file]
    - file
    determine file type
    file [file]
    - du
    estimate file space usage
    du [option] [file]
    - find
    search for files in directory hierarchy
- home 디렉토리에 있는 readme file에 비밀번호 존재 → [비밀번호 비공개]
- logout → 로그아웃

### Helpful Reading Material

클립보드 공유 방법

```bash
sudo apt update

sudo apt install spice-vdagent

sudo systemctrl start spice-vdagentd.service

sudo systemctl enable spice-vdagentd.service
```
