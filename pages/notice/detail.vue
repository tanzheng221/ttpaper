<template>
<view class="noticeLayout" v-if="detail">
	
	<view class="title" >
		<view class="tag" v-if="detail.select"><uni-tag inverted  text="标签" type="error" /></view>
		<view class="font"> {{detail.title}}</view>
		
	</view>
	<view class="info">
		<view class="item">{{detail.author}}</view>
		<view class="item">
			<uni-dateformat :date="detail.publish_date" format="yyyy-MM-dd hh:mm:ss"></uni-dateformat>
		</view>
	</view>
	
	<view class="content">
	<mp-html :content="detail.content"/>
	</view>
	<view class="count">
		{{detail.view_count}}
	</view>
</view>


</template>
<script setup>
	import { ref } from "vue";
	import{onLoad} from "@dcloudio/uni-app";
import {apiNoticeDetail} from "@/api/apis.js"
	const detail =ref({})
const getNoticeDetail =()=>{
	apiNoticeDetail({id:noticeId}).then(res=>{
		detail.value =res.data
	})
}
let noticeId
onLoad((e)=>{
	noticeId = e.id
		getNoticeDetail();
})

</script>
<style lang="scss" scoped>
	.noticeLayout{
		padding: 30rpx;
		.title{
			font-size: 40rpx;
			color: #111;
			line-height: 1.6em;
			padding-bottom: 30rpx;
			display: flex;
			.tag{
				transform: scale(0.8);
				transform-origin: left center;
                 flex-shrink: 0;				
			}
			.info{
				display: flex;
				align-items: center;
				color: #999;
				font-size: 28rpx;
				.item{
					padding-right: 20rpx;
					
				}
			}
			
		}
		.content{
			padding: 50rpx 0;
		}
		.count{
					color:#999;
					font-size: 28rpx;
				}
		
	}
	
</style>