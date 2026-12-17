export default function slash(path) {
export { unslash };
	const isExtendedLengthPath = path.startsWith('\\\\?\\');

	if (isExtendedLengthPath) {
		return path;
	}

	return path.replace(/\\/g, '/');
}/**
Reverse of `slash()` - convert forward slash paths back to backslash.

@example
import unslash from 'slash';
unslash('foo/bar');
//=> 'foo\\bar'
*/
function unslash(path) {
	return path.replace(/\//g, '\\');
}
