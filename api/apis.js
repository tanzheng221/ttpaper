import {
	request
} from '@/utils/request.js'

export function apiGetBanner() {
	return request({
		url: "/homeBanner"
	})
}
export function apiGetRandom() {
	return request({
		url: "/randomWall"
	})
}

export function apiGetNotice(data = {}) {
	return request({
		url: "/wallNewsList",
		data
	})
}

export function apiGetClassify(data = {}) {
	return request({
		url: "/classify",
		data
	})
}

export function apiGetClassList(data = {}) {
	return request({
		url: "/wallList",
		data
	})
}


export function apiGetSetupScore(data = {}) {
	return request({
		url: "/setupScore",
		data
	})
}

export function apiWriteDownload(data = {}) {
	return request({
		url: "/downloadWall",
		data
	})
}

export function apiDetailWall(data = {}) {
	return request({
		url: "/detailWall",
		data
	})
}

//获取用户信息
export function apiUserInfo(data = {}) {
	return request({
		url: "/userInfo",
		data
	})
}
//获取下载与评分
export function apiGetHistoryList(data = {}) {
	return request({
		url: "/userWallList",
		data
	})
}
//获取通知
export function apiNoticeDetail(data = {}) {
	return request({
		url: "/wallNewsDetail",
		data
	})
}
//搜索壁纸
export function apiSearchData(data = {}) {
	return request({
		url: "/searchWall",
		data
	})
}