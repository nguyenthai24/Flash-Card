import type { PropsWithChildren } from 'react';
import { WorkspaceShell } from '~/features/workspace/components/WorkspaceShell';

export default function WorkspaceLayout({ children }: PropsWithChildren) {
  return <WorkspaceShell>{children}</WorkspaceShell>;
}
