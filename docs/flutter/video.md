# 视频 ApronVideo

`ApronVideo` 用于播放视频源。网络示例需要互联网连接，离开页面时应遵循控制器的资源释放要求。

```dart
ApronVideo(source: Uri.parse('https://example.com/video.mp4'))
```

支持的媒体格式受 Flutter 平台播放器能力影响；请在目标设备上验证实际资源。
