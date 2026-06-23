import { Input as InputPrimitive } from '@base-ui/react/input'

import { cn } from '@/lib/utils'

const Input = ({ className, ...props }: InputPrimitive.Props) => {
  return <InputPrimitive className={cn(className)} {...props} />
}

export { Input }

