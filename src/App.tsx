import { FC } from 'react'
import { flowMax, SimplePropsAdder, addStateHandlers } from 'ad-hok'
import {branchIfNullish} from 'ad-hok-utils'

const typedAs = <TValue,>(value: TValue) => value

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
  branchIfNullish('accessToken', {returns: () => <div>no access token yet</div>}),
)

const App: FC = flowMax(
  addAccessToken,
  ({accessToken}) => <div>logged in: {accessToken}</div>
)

export default App
