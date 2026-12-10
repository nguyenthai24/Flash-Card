import { css } from 'styled-components';
import { PRODUCT } from '~/theme/colors';

export const ink = PRODUCT.ink;
export const muted = PRODUCT.muted;
export const accent = PRODUCT.accent;
export const accentDark = PRODUCT.accentDark;
export const danger = PRODUCT.danger;

export const focusRing = css`
  outline: 3px solid ${PRODUCT.warm};
  outline-offset: 2px;
`;
