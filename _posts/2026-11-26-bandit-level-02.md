---
layout: post
title: "Bandit Level 2 → 3"
date: 2026-11-26 00:00:00 +0900
categories: [Linux]
series: bandit
bandit_order: 3
permalink: /blog/linux/bandit/level-02/
---

[← Bandit 목록]({{ "/blog/linux/bandit/" | relative_url }})

## Level Goal

The password for the next level is stored in a file called —**spaces in this filename** —located in the home directory

### How to solve

- cat spaces\ in\ this\ filename을 통해 비밀번호 확인 가능
- 파일 이름에 스페이스가 있을 경우 아래 이미지와 같은 오류를 발생 시키며 파일을 찾지 못함
따라서 백슬래시 기호를 스페이스 마다 붙여서 이 문제를 해결할 수 있다.

    *(원본 실습 화면은 비밀번호 노출 방지를 위해 생략)*

- 파일 이름에 —가 들어간 경우 뒷 파일명을 옵션으로 인식한다.
이를 해결하기 위해서는 — —”파일명”으로 해결할 수 있다.
- password → [비밀번호 비공개]

### Helpful Reading Material

- Google Search for “spaces in filename”
