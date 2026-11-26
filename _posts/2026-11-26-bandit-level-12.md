---
layout: post
title: "Bandit Level 12 → 13"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 13
permalink: /blog/linux/bandit/level-12/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in the file **data.txt**, which is a hexdump of a file that has been repeatedly compressed. For this level it may be useful to create a directory under /tmp in which you can work. Use mkdir with a hard to guess directory name. Or better, use the command “mktemp -d”. Then copy the datafile using cp, and rename it using mv (read the manpages!)

### How to solve

- hexdump 파일이란 2진수 파일을 사람이 읽기 쉽도록 16진수로 변환한 파일이다.
- xxd file을 통해서 hex dump 파일을 만들 수 있고 xxd -r file 을 통해서 hexdump로 만들어진 파일을 복원할 수 있다.
- 리다이렉션을 통해서 hexdump 파일 복원값을 tmp 폴더에 저장을 한뒤 확인을 해보면 아직 열리지 않는다
    - 이유는 아직 압축이 되어있는 파일이기 때문
- file 명령어를 통해서 어떤 파일인지 확인 할수 있는데 file 명령어는 확장자가 아닌 내부 내용을 확인하기 때문에 확장자와 상관 없이 파일의 유형을 확인 할 수 있다.
- 여기에서 나오는 파일의 유형은 gzip, bzip2, tar 3가지
    - gzip 풀이 gzip -d file(d: 압축 해제)
    - bzip2 풀이 bzip2 -d file(d: 압축 해제)
    - tar 풀이 tar -xvf file (x: 압축 해제, v: 과정 공유, f: 파일지정)
    - 각각의 유형을 설명하면 gzip은 빠르고 간편한 압축 형식, bzip2는 gzip보다 강력하지만 느린 압축 형식, tar는 이러한 압축 파일들을 묶어놓은 파일형식이다.
- 상당히 여러번 압축이 되어있기 때문에 압축 해제한 파일을 계속해서 리다이렉션으로 생성하며 file 명령어로 파일의 유형 확인하면서 압축을 풀다보면 ascii 파일 확인 가능, 이 파일을 열면 비밀번호를 확인 할 수 있다.
- 추가적으로 로그인한 사용자는 권한이 별로 없기 때문에 아무 폴더에나 파일을 생성할 수 없다. 따라서 임시 파일 저장 공간이 tmp에 파일을 만들건데 만드는 방식은 mkdir 과 mktemp -d가 있다 mktemp -d 는 tmp 공간에 기존 디렉토리와 이름이 겹치지 않는 랜덤한 이름의 디렉토리를 생성해준다

### Helpful Reading Material

[https://en.wikipedia.org/wiki/Hex_dump](https://en.wikipedia.org/wiki/Hex_dump)
