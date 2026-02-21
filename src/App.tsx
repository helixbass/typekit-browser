import { FC } from 'react'
import { flowMax, SimplePropsAdder, addStateHandlers } from 'ad-hok'
import {branchIfNullish, addEffectOnMount} from 'ad-hok-utils'

const typedAs = <TValue,>(value: TValue) => value

const CLIENT_ID = 'TypekitPlatformDemoApp'

const addAccessToken: SimplePropsAdder<{accessToken: string}> = flowMax(
  addStateHandlers(
    {
      accessToken: typedAs<string | undefined>(undefined),
    },
    {
      setAccessToken: () => (accessToken: string) => ({
        accessToken,
      }),
    },
  ),
  addEffectOnMount(() => () => {
    (window as any).AdobeCreativeSDK.init({
      clientID: CLIENT_ID,
      scope: 'openid,tk_platform,tk_platform_mp',
      onError: (error: unknown) => {
        console.log("AdobeCreativeSDK init() error: ", error)
      }
    })
  }),
  branchIfNullish('accessToken', {returns: () => <div>no access token yet</div>}),
)

const App: FC = flowMax(
  addAccessToken,
  ({accessToken}) => <div>logged in: {accessToken}</div>
)

export default App
