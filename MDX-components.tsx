'use client'

import * as React from 'react'
import type { MDXComponents } from 'mdx/types'


export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {

        h1: (props) => <h1 className="text-4xl font-bold mt-6 mb-4" {...props} />,
        h2: (props) => <h2 className="text-2xl font-semibold mt-5 mb-3" {...props} />,
        p: (props) => <p className="text-gray-700 leading-relaxed mb-4" {...props} />,
        code: (props) => (
            <code
                className="bg-gray-100 text-sm px-1 py-0.5 rounded font-mono text-blue-600"
                {...props}
            />
        ),
        pre: (props) => (
            <pre
                className="bg-gray-900 text-gray-100 text-sm p-3 rounded-md overflow-x-auto"
                {...props}
            />
        ),
        a: (props) => (
            <a className="text-blue-600 underline hover:text-blue-800" {...props} />
        ),
        ...components,
    }
}
