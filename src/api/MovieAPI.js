const API_KEY = '13cd91de045fd91fc382d7ec341649a4';
/** 일별 박스 오피스 정보 조회 */
export async function getMovieList() {
    //fetch 호출 (await 키워드)
   
    const response = await fetch('http://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=13cd91de045fd91fc382d7ec341649a4&targetDt=20260422')

    if (!response.ok) throw new Error();

    const data = await response.json();
    console.log('data', data);

    return data.boxOfficeResult.dailyBoxOfficeList;
}

/** 영화 코드 전달하여 영화 상세 정보 조회 */
export async function getMovieByMovieCode(movieCd) {
    try {
        const response = await fetch(`http://www.kobis.or.kr/kobisopenapi/webservice/rest/movie/searchMovieInfo.json?key=${API_KEY}&movieCd=${movieCd}`);

        if (!response.ok) throw new Error();

        const data = await response.json();
        console.log(data);
        return data.movieInfoResult.movieInfo;
    } catch (e) {

    }
    



    
}
