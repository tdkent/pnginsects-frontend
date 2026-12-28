import ReactDOM from "react-dom";

interface Props {
	handleClick: (value: boolean) => void;
}

export default function Backdrop({ handleClick }: Props) {
	const backdrop = (
		<button
			className="fixed top-0 left-0 z-40 h-screen w-full bg-black/90"
			onClick={() => handleClick(false)}
			type="button"
			aria-label="Close"
			tabIndex={-1}
		/>
	);
	return ReactDOM.createPortal(
		backdrop,
		document.getElementById("backdrop") as HTMLElement,
	);
}
