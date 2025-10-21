import '@testing-library/jest-dom';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Todo from './Todo';

describe('<Todo />', () => {
  it('should render', () => {
    render(<Todo todo={{ text: 'foo', done: false }} />);
    expect(screen.getByText('foo')).toBeInTheDocument();
    expect(screen.getByText('Set as done')).toBeInTheDocument();
  });
});
