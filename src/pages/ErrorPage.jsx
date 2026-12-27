import React from 'react'
import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

const ErrorPage = () => {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404
  usePageTitle(notFound ? 'Page not found' : 'Something went wrong')
  if (!notFound) console.error(error)

  return (
    <main className='error-page'>
      <p className='error-page__code'>{notFound ? '404' : 'Oops!'}</p>
      <h1>{notFound ? "This page doesn't exist" : 'Something went wrong'}</h1>
      <p>
        {notFound
          ? 'The link may be old or mistyped.'
          : 'Please try again. If it keeps happening, go back to the home page.'}
      </p>
      <div className='error-page__actions'>
        <Link className='status-message__button' to='/'>Go Home</Link>
        <Link className='status-message__button status-message__button--ghost' to='/country'>Browse countries</Link>
      </div>
    </main>
  )
}

export default ErrorPage
