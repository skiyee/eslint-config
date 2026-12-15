import type { FlatConfigItem } from '../../types'

import { interopDefault } from '../../helper/utils'

export async function commands(): Promise<FlatConfigItem[]> {
  const createCommands = await interopDefault(import('eslint-plugin-command/config'))

  return [
    {
      ...createCommands(),
      name: 'skiyee/commands/rules',
    },
  ]
}
