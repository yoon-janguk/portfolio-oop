---
layout: post
title: "06. 권한"
date: 2026-03-02
categories: [Linux]
series: linux-basics
lesson_order: 6
permalink: /blog/linux/basics/permissions/
---

## UID/GID

- 컴퓨터는 여러사람이 사용할 수 있기 때문에 이를 계정을 통해서 구분 → 다른 사람의 계정을 함부로 확인할수 없도록 하는 권한 존재
- 컴퓨터가 계정을 관리하는 방법은 id → 사용자는 계정이름을 작성하지만 컴퓨터는 UID(User Id)를 통해서 계정을 인식
- GID(Group Id) 컴퓨터를 사용하는 사람이 100명이 된다고 가정 → 파일에 대한 권한을 하나하나 부여하기 힘들기 때문에 비슷한 역할을 하는 사람들끼리 그룹을 묶어서 권한 부여
- root 계정은 최고 관리자 권한 → 모든 권한을 다 가지고 모든 행위 가능
- 일반 사용자는 일반 shell($), root 계정은 zsh(#)사용
- 일반적으로 계정은 계정 이름의 그룹을 가지고 따로 설정 가능

## passwd

- /etc/passwd 파일에 저장된 모든 유저의 정보 → 기본적으로 존재하는 계정이 약 50개

![학습 실습 화면]({{ '/assets/images/linux-basics/06-1.png' | relative_url }})

1. 계정이름(ID)
2. 비밀번호
passwd 파일이 모두에게 공개 되면 안되기 때문에 /etc/shadow 파일로 이동후 x로 표시
3. UID
4. GID
5. 사용자의 별명(주로 계정 이름 그대로 사용)
6. 홈 디렉토리 위치
7. 로그인 쉘
usr/bin/nologin 쉘을 사용하는 경우는 로그인 할 수 없는 계정(시스템 계정)

## rwx

- r : read  → 읽기 권한
파일 : 파일안에 내용 확인
디렉토리 : 디렉토리 안에 있는 파일, 디렉토리 확인 가능
- w : write → 쓰기 권한
파일 : 파일 수정 가능
디렉토리 : 디렉토리 안에 파일, 디렉토리 생성 가능
- x : execute → 실행 권한
파일 : 파일 실행 가능
디렉토리 : 디렉토리에 접근 (cd)
- 권한 표시 방법

![학습 실습 화면]({{ '/assets/images/linux-basics/06-2.png' | relative_url }})

1. rw- : 소유자 권한(root)
2. r— : 그룹 권한 (root)
3. r— : 기타 사용자 권한(소유자, 그룹 멤버 모두 아님)

## 특수 권한

1. setuid
    - 그 파일을 실행할 때, 그 파일의 소유주의 권한으로 실행
    
    ![학습 실습 화면]({{ '/assets/images/linux-basics/06-3.png' | relative_url }})
    
    - 실행 권한이 있는 상태 rwx에서 setuid 권한 → rws
    - 실행 권한이 없는 상태 rw-에서 setuid 권한 → rwS
    - passwd : 비밀번호를 변경하는 명령어
    비밀번호를 변경하기 위해서는 /etc/shadow 파일이 필요한데 이 파일을 아무에게나 공개할 수는 없기 때문에 passwd 파일을 사용할때만 소유주 권한을 부여 하는 권한
2. setgid
    - 파일을 실행할 때, 그 파일의 그룹의 권한으로 실행
3. sticky bit
    - 디렉토리에 설정되는 권한
    - 누구나 마음껏 파일을 생성 가능 → 파일 삭제는 만든 사람만 가능
    - 실행 권한이 있는 상태 → rwt
    - 실행 권한이 없는 상태 → rwT

## 권한 수정

- chmod 명령어를 통해서 부여된 권한 수정
chmod [u(user),g(group),o(others)] + [+,-] + [r,w,x] + [file name]
- 권한 숫자 표현 가능
r : 4
w : 2
x : 1
rwx r— r— → 744
chmod 644 + [file name] 가능
