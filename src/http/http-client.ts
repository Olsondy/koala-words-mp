import useStore from '@src/stores'
import axios, { type AxiosResponse } from 'axios'
import { uniAdapter } from 'fant-axios-adapter'

axios.defaults.timeout = 30000
export default class ApiClient {
  /**
   * 创建axios
   */
  public static server() {
    // 可以在这里拦截
    const baseURL = import.meta.env.VITE_BASEURL
    return ApiClient.create(baseURL)
  }

  private static create(baseURL: string) {
    const instance = axios.create({
      withCredentials: true,
      baseURL,
      adapter: uniAdapter, // 指定适配器
    })
    instance.interceptors.request.use(
      (request) => {
        // 设置conten-type
        request.headers['Content-Type'] = 'application/json'
        // 设置请求唯一标识（便于查询请求日志）
        request.headers.trace_id = new Date().getTime()
        request.headers['app-language'] = uni.getStorageSync('koala_locale') || uni.getLocale()
        const tokenVal = uni.getStorageSync('Authorization')
        if (tokenVal) {
          request.headers.authorization = JSON.parse(tokenVal)
        }
        const clientId = uni.getStorageSync('clientId')
        if (clientId) {
          request.headers.clientid = clientId
        }
        // // 开发调试环境使用默认token, 如不需要则注释
        // if (import.meta.env.MODE === 'development' || import.meta.env.VITE_PROFILE === 'dev') {
        //   request.headers['user-token'] =
        //     'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJNWi1DbGllbnQiLCJzdWIiOiJMb2dpbi1DaGVjayIsImN1c3RvbWVyQ2xhaW0iOiJ7XCJ1c2VyQ29kZVwiOlwiNjAxNDQ5ODE5ODM1NTY4MTI4XCIsXCJlbWFpbFwiOlwibXo0OTA4NDgxNzNAMTYzLmNvbVwiLFwibW9iaWxlXCI6XCIxODUxMzA3Mzk5NFwifSIsIm5iZiI6MTcxMTI3MTAzMCwiaXNzIjoiTVotU2VydmVyIiwiZXhwIjoxNzEzODYzMjEwfQ.hLYFoFFSZomM50h_6OsTWg2BoJVUhy4PJAPLc39Z3sCLScK0NXmQ62H3Lyh8Bi_xEBcJxe8XtLbd7Cz9uYGJRy7OS-xblazPYzJmZbuRqAAX_PNiQ9C08VcucbXr6PmUZZa7qoDv0UkeSUhib1s7FiZ-Z8HsXlZATaX9EjgpspcQbYLEWu6ZVgFNxskARpuhcQZMh3fONrRRCVZcpHYRP97dmR5GRiEl3kH0VaFRBOavPkK7R_y3gEuXsOsUVacj9zNNG-_6cAt0ZaJz8PGvnL8SxyCpW2b-25_pOklTBin8kWz6uO16Y56P0kU9RCZMQRNFTEy5ckgniBBQiFRQxg'
        // }
        return request
      },
      (error) => {
        return Promise.reject(error)
      },
    )

    instance.interceptors.response.use(
      (response) => {
        const store = useStore()
        console.log('get response', response)
        // 此处为前后端约定的接口成功的字段，旨在处理状态码为200的错误响应，可自行调整
        if (response.data.success) {
          if (response.data.code === 302) {
            const newSuccess = {} as any
            newSuccess.type = 'invalid'
            newSuccess.code = response.data.code
            store.toastInstance = newSuccess
            return false
          }
          // 如果是登录成功的接口则会返回授权token, 存到缓存中
          if (response.headers.token) {
            uni.setStorageSync('token', JSON.stringify(response.headers.token))
          }
          if (response.data?.data?.token) {
            uni.setStorageSync('token', JSON.stringify(response.data.data.token))
          }
          return response.data?.data
        }
        else {
          if (!response.data.msg) {
            response.data.msg = `${response.status}服务器内部异常`
          }
        }
        return response.data?.data
      },
      (error) => {
        const store = useStore()
        if (error.status !== 0 && !error.status) {
          const newError = error as any
          newError.msg = newError.msg || '请检查网络设置'
          newError.type = 'error'
          store.toastInstance = newError
          return Promise.reject(newError)
        }
        // const pages = getCurrentPages() as any[]
        switch (error.status) {
          case 1:
            error.msg = '网络超时!'
            break
          case 403:
            error.msg = `${error.status} 禁止访问!`
            break
          case 500:
            error.msg = `${error.status} 服务内部异常!`
            break
          case 502:
            error.msg = `${error.status} 服务器暂不可用!`
            break
          case 503:
            error.msg = `${error.status} 服务器升级中!`
            break
          case 404:
            error.msg = `${error.status} 服务器无回应!`
            break
          default:
            error.msg = `${error.status} 未知错误!`
        }
        error.type = 'error'
        store.toastInstance = error
        console.error(error)
        return Promise.reject(error)
      },
    )
    return instance
  }
}
