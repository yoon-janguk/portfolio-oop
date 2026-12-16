# Portfolio OOP

기존 Jekyll 기반 개인 포트폴리오에 객체지향 프로그래밍을 적용하여 블로그 탐색 기능을 개선한 프로젝트입니다.
## 배포 링크

- [개선된 포트폴리오](https://yoon-janguk.github.io/portfolio-oop/)
- [Blog Explorer](https://yoon-janguk.github.io/portfolio-oop/blog/explorer/)

## 1. Project Overview

기존 포트폴리오는 자기소개, 프로젝트, 연구 활동 및 기술 블로그를 제공하는 정적 웹사이트입니다. 기존에는 카테고리별 페이지를 이동하며 게시글을 탐색해야 했습니다. 게시글이 증가함에 따라 원하는 글을 효율적으로 찾을 수 있도록 통합 검색 기능인 Blog Explorer를 구현하였습니다.

![Blog Explorer 실행 화면](docs/screenshots/explorer.png)

## 2. Main Features

- 게시글 제목 기반 실시간 검색
- 카테고리 및 시리즈별 필터링
- 최신순 및 오래된순 정렬
- 검색 및 필터 조건 초기화
- 게시글 데이터 유효성 검증 및 중복 방지

## 3. Before & After

| 구분 | 기존 구조 | 개선된 구조 |
|---|---|---|
| 게시글 탐색 | 카테고리별 페이지 이동 | 통합 검색 및 필터링 |
| 데이터 관리 | Jekyll 기반 정적 출력 | Post, PostRepository |
| 상태 관리 | 통합 필터 상태 없음 | FilterState |
| 화면 출력 | 정적 HTML | PostRenderer |
| 기능 제어 | 통합 제어 객체 없음 | BlogController |
객체지향 개선 작업을 시작하기 전의 소스를 별도의 커밋으로 보존하였으며, 아래 링크를 통해 개선 전후의 코드와 변경 사항을 확인할 수 있습니다.

- [개선 전 포트폴리오](https://github.com/yoon-janguk/portfolio-oop/tree/b84f583)
- [개선 후 포트폴리오](https://github.com/yoon-janguk/portfolio-oop/tree/main)
- [개선 전후 코드 비교](https://github.com/yoon-janguk/portfolio-oop/compare/b84f583...main)

## 4. Project Structure

```text
portfolio-oop/
├── assets/
│   ├── data/posts.json
│   ├── js/
│   │   ├── Post.js
│   │   ├── PostRepository.js
│   │   ├── FilterState.js
│   │   ├── PostRenderer.js
│   │   ├── BlogController.js
│   │   └── main.js
│   └── main.scss
├── blog/
│   ├── index.html
│   └── explorer/index.html
├── docs/screenshots/
└── README.md
```

## 5. Object-Oriented Design

```mermaid
classDiagram
    class Post {
        -title
        -date
        -categories
        -series
        -url
        +matchesKeyword(keyword)
        +matchesCategory(category)
        +matchesSeries(series)
    }
    class PostRepository {
        -posts
        +add(post)
        +getAll()
        +search(keyword)
        +filter(state)
    }
    class FilterState {
        -keyword
        -category
        -series
        -sort
        +setKeyword(keyword)
        +setCategory(category)
        +setSeries(series)
        +setSort(sort)
        +reset()
    }
    class PostRenderer {
        +render(posts)
    }
    class BlogController {
        +refresh()
        +search(keyword)
        +changeCategory(category)
        +changeSeries(series)
        +changeSort(sort)
        +reset()
    }
    PostRepository o-- Post
    PostRepository ..> FilterState
    PostRenderer ..> Post
    BlogController --> PostRepository
    BlogController --> FilterState
    BlogController --> PostRenderer
```

| 클래스 | 책임 |
|---|---|
| Post | 개별 게시글 데이터, 유효성 검증 및 조건 일치 판단 |
| PostRepository | 게시글 저장, 중복 검증, 검색, 필터링 및 정렬 |
| FilterState | 검색 및 필터 조건과 상태 규칙 관리 |
| PostRenderer | 게시글 목록의 DOM 렌더링 |
| BlogController | 사용자 요청 처리 및 객체 간 협력 제어 |

## 6. Design Principles

### Encapsulation

Private field를 이용하여 내부 데이터를 보호하였습니다. Post의 categories와 PostRepository의 getAll()은 배열의 복사본을 반환하여 외부에서 원본 배열을 직접 변경하지 못하도록 하였습니다.

### Abstraction

검색, 필터링 및 정렬의 내부 구현을 객체의 메서드로 분리하였습니다. UI는 내부 알고리즘 대신 BlogController의 메서드를 호출합니다.

### Single Responsibility Principle

데이터 관리, 저장소 관리, 상태 관리, 화면 출력 및 기능 제어의 책임을 각각 분리하였습니다.

### Dependency Injection

BlogController는 생성자를 통해 repository, state, renderer 객체를 전달받습니다. 이를 통해 객체 생성과 기능 제어를 분리하였습니다.

### State Management

FilterState는 허용되지 않는 정렬 및 시리즈 값을 제한하고, 카테고리 변경에 따른 시리즈 초기화 규칙을 관리합니다.

### Design Trade-offs

검색, 필터링, 정렬 기능을 하나의 JavaScript 파일에서 함수와 변수만으로 구현하는 방법도 고려할 수 있습니다. 이러한 방식은 초기 구현이 간단하고 파일 수가 적다는 장점이 있지만, 기능이 추가될수록 데이터 관리, 상태 관리, 화면 출력 간의 의존성이 높아질 수 있습니다.

본 프로젝트에서는 각 기능의 책임을 객체별로 분리하여 특정 기능을 수정하거나 확장할 때 다른 객체에 미치는 영향을 줄이고, 객체별로 독립적인 검증이 가능하도록 설계하였습니다.

다만 객체지향 방식을 적용하면서 클래스와 파일의 수가 증가하였으며, 객체 간 연결 관계를 설계하고 관리해야 하는 추가적인 비용이 발생하였습니다.

또한 현재 검색 방식은 전체 게시글을 순회하며 조건을 검사하기 때문에 게시글 수가 크게 증가하면 검색 성능이 저하될 수 있습니다. 현재는 게시글이 40개이므로 별도의 검색 인덱스나 서버를 도입하지 않고 브라우저에서 직접 처리하는 방식을 선택하였습니다.

## 7. Object Collaboration

```mermaid
sequenceDiagram
    actor User
    participant UI as main.js
    participant C as BlogController
    participant S as FilterState
    participant R as PostRepository
    participant P as Post
    participant V as PostRenderer
    User->>UI: Enter keyword
    UI->>C: search(keyword)
    C->>S: setKeyword(keyword)
    C->>R: filter(state)
    loop Each post
        R->>P: matchesKeyword(keyword)
        P-->>R: Matching result
    end
    R-->>C: Filtered posts
    C->>V: render(posts)
    V-->>User: Display results
```

## 8. Object Verification

각 클래스를 구현한 후 Chrome DevTools Console에서 객체를 직접 생성하고 메서드를 호출하여 단계별로 검증하였습니다. 아래 이미지는 실제 개발 과정에서 촬영한 화면이며, 관련 영역만 잘라 첨부하였습니다. 붉은 오류 메시지는 잘못된 입력을 의도적으로 전달하여 예외 처리를 확인한 결과입니다.

### 8.1 Post — 캡슐화 및 유효성 검증

| 검증 항목 | 실제 결과 |
|---|---|
| Bandit / Python 검색 | true / false |
| 빈 제목으로 객체 생성 | Title is required. |
| 반환된 categories에 Security 추가 | 원본은 Linux 유지 |

![Post 유효성 및 캡슐화](docs/screenshots/post-validation.png)

All, Linux, Security 카테고리와 All, bandit, linux-basics 시리즈의 일치 여부도 확인하였습니다.

![Post 조건 일치 검증](docs/screenshots/post-matching.png)

### 8.2 PostRepository — 저장소 관리

| 검증 항목 | 실제 결과 |
|---|---|
| 전체 게시글 | 40개 |
| Bandit 검색 | 26개 |
| 존재하지 않는 검색어 | 빈 배열 |
| 중복 게시글 추가 | Duplicate post. |
| 일반 객체 추가 | Invalid post. |
| 반환 배열 수정 | 복사본 39개, 원본 40개 |

![PostRepository 검색 및 예외 처리](docs/screenshots/repository.png)

### 8.3 FilterState — 상태 및 불변 조건 관리

초기 상태와 검색어, 카테고리, 시리즈, 정렬 조건을 변경한 상태를 비교하였습니다.

![FilterState 상태 변경](docs/screenshots/state-values.png)

| 검증 항목 | 실제 결과 |
|---|---|
| Security News로 카테고리 변경 | Series가 All로 초기화 |
| Security News에서 bandit 선택 | Invalid series. |
| random 정렬 설정 | Invalid sort. |
| reset() | 빈 검색어, All, All, newest |

![FilterState 예외 및 초기화](docs/screenshots/state-rules.png)

### 8.4 PostRepository와 FilterState — 복합 필터 검증

기본 상태에서는 40개, Bandit + Linux + bandit 조건에서는 26개, 존재하지 않는 검색어에서는 빈 배열이 반환되었습니다.

![복합 필터 검증](docs/screenshots/combined-filter.png)

### 8.5 PostRenderer — 화면 출력 검증

임시 DOM 컨테이너를 생성한 후 전체 목록과 필터링된 목록을 렌더링하였습니다. 검색 결과가 없을 때는 No posts found. 메시지가 표시되는 것을 확인하였습니다.

![PostRenderer 게시글 출력](docs/screenshots/renderer-results.png)

![PostRenderer 빈 결과 출력](docs/screenshots/renderer-empty.png)

### 8.6 BlogController — 객체 간 협력 검증

| 실행 메서드 | 실제 결과 |
|---|---|
| refresh() | 카드 40개 |
| search("Bandit") | 카드 26개 |
| changeSort("random") | Invalid sort. |
| 예외 발생 후 상태 확인 | newest 및 카드 26개 유지 |

![BlogController 협력 검증](docs/screenshots/controller.png)

### 8.7 Verification Summary

각 객체의 독립적인 동작을 검증한 후 객체들을 연결하여 검색 및 필터 기능을 구현하였습니다. 최종 Blog Explorer에서 한글 검색어 '호텔'에 해당하는 게시글이 표시되는 것도 확인하였습니다.

## 9. How to Run

```bash
bundle install
bundle exec jekyll serve
```

- Portfolio: http://localhost:4000/portfolio-oop/
- Blog Explorer: http://localhost:4000/portfolio-oop/blog/explorer/

## 10. Technologies

HTML, CSS/SCSS, JavaScript (ES Modules), JSON, Jekyll, Node.js, Git, GitHub Pages

## 11. Conclusion

기존 정적 포트폴리오에 객체지향 설계를 적용하여 동적인 게시글 탐색 기능을 구현하였습니다. 각 객체의 책임을 분리하고 내부 데이터를 보호하며, 객체 간 협력을 통해 기능을 수행하도록 개선하였습니다. 개발 과정에서 객체별 동작과 예외 처리, 상태 변화 및 화면 출력을 직접 검증하였습니다.
