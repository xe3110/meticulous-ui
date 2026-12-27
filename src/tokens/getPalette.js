import colors from '../colors/colorMap';

/** Resolves a `theme` prop, which is a palette name (`'teal'`) or a palette object. */
const getPalette = (theme) => (typeof theme === 'object' ? theme : colors[theme]) ?? undefined;

export default getPalette;
