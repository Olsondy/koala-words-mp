/*
 * @Author: Olsond
 * @Description: loginApi
 */
import http from '@src/http/http-client'
import type { IUser, WechatLoginBody } from '@src/types'
// 这里将API方法统一管理
export default class LoginApi {
  /**
   * 登录
   */
  static login(loginParams: WechatLoginBody): Promise<IUser> {
    console.log('loging params=====', loginParams)
    return http
      .server()
      .post('/auth/v1/wx-login', loginParams, {})
      .then((res) => {
        return res
      }).catch((err) => {
        return err
      })
  }

  /**
   * 退出登录
   */
  static signOut(): Promise<any> {
    return http
      .server()
      .post('/user/v1/exit', {})
      .then((res) => {
        return res
      }).catch((err) => {
        return err
      })
  }

  /**
   * 获取用户信息
   */
  static getCurrentInfo(): Promise<IUser> {
    return http
      .server()
      .post('/user/v1/info', {}, {})
      .then((res) => {
        return res
      })
      .catch((err) => {
        return err
      })
  }
}
