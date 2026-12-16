# AI A 인수인계 문서

## 1. 목표
Assignment 4의 Weather Monitoring Dashboard에 **Daily History 검색 기능(History Search)** 을 추가하는 것이 목표이다. 사용자가 날짜(YYYY-MM-DD) 또는 온도를 입력하면 Daily History 테이블이 입력값에 맞게 필터링되어 표시되도록 구현한다.

---

## 2. 현재 상태
AI A에서 다음 기능을 구현하였다.

- Daily History 영역에 검색 입력창 추가
- 검색창 UI 및 스타일 적용
- 날짜(YYYY-MM-DD) 검색 기능 구현
- 온도 검색 기능 구현
- 입력값 변경 시 실시간 필터링 구현
- 검색 결과가 없는 경우 "검색 결과가 없습니다." 메시지 출력
- 기존 Refresh 버튼 및 Dashboard 기능 정상 동작 확인

현재 구현은 정상적으로 동작하며, 주요 기능 테스트를 완료하였다.

---

## 3. 실행 명령

프로젝트 실행

```bash
git clone <저장소 주소>
cd SKT-asgmt4
```

Live Server 또는 동일한 로컬 웹 서버 환경에서 실행한다.

브라우저에서 index.html을 열어 Dashboard를 실행한다.

---

## 4. 통과한 검사

다음 검사를 통과하였다.

- 검색 입력창 표시
- 날짜 검색
- 온도 검색
- 부분 문자열 검색
- 검색어 삭제 시 전체 목록 복원
- 검색 결과 없음 표시
- 기존 Refresh 기능 정상 동작
- 기존 Dashboard 기능 정상 동작

---

## 5. 남은 문제

현재 구현에는 다음 개선 사항이 남아 있다.

- Refresh 수행 후 검색 상태 유지 여부 개선
- 저장 이력이 없는 경우(No history)와 검색 결과가 없는 경우를 구분하여 표시
- 검색 관련 예외 처리 보완
- 최종 검사 10개 재실행 및 검증

---

## 6. 다음 작업

AI B는 아래 작업을 수행한다.

1. Refresh 후 검색 상태 유지 기능 구현
2. No history와 검색 결과 없음 메시지 분리
3. 예외 처리 보완
4. 고정 검사 10개 실행
5. 검사 결과 및 비교표 작성

---

## 7. 변경 금지 범위

다음 기능은 정상 동작하므로 변경하지 않는다.

- Open-Meteo API 연동
- Current Weather 표시
- Source Information 표시
- Status 표시
- Last Successful Data 표시
- Fixture Test 기능
- 기존 데이터 저장(Local Storage) 구조
- 기존 Dashboard 레이아웃