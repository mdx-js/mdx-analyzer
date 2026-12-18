import type {ReactNode} from 'react'

const components = {
  a: (props: {children: ReactNode; href?: string}) => (
    <a href={props.href}>{props.children}</a>
  )
}

export function useMDXComponents(): typeof components {
  return components
}
