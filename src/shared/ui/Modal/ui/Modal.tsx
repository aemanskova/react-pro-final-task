import { useEffect, useRef, type FC, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { MODAL_OVERLAY_ID } from '../config';
import { getModalNodeById } from '../utils';
import './Modal.css';

interface Props {
	isOpen: boolean;
	title: string;
	body: ReactNode;
	closeHandler: () => void;
}

export const Modal: FC<Props> = ({ isOpen, ...restProps }) => {
	const modalOverlayNode = getModalNodeById(MODAL_OVERLAY_ID);

	useEffect(() => {
		if (!modalOverlayNode) {
			return;
		}

		if (isOpen) {
			modalOverlayNode.classList.add('my-modal__overlay_open');
		} else {
			modalOverlayNode.classList.remove('my-modal__overlay_open');
		}

		return () => {
			modalOverlayNode.classList.remove('my-modal__overlay_open');
		};
	}, [isOpen, modalOverlayNode]);

	if (!modalOverlayNode) {
		return null;
	}

	return createPortal(
		<ModalInner {...restProps} isOpen={isOpen} />,
		modalOverlayNode
	);
};

const ModalInner: FC<Props> = ({ title, isOpen, closeHandler, body }) => {
	const ref = useRef<HTMLDivElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const triggerRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		triggerRef.current = document.activeElement as HTMLElement | null;
		closeButtonRef.current?.focus();

		const handleClickOutside = (event: MouseEvent): void => {
			if (ref.current && !ref.current.contains(event.target as Node)) {
				closeHandler();
			}
		};

		const handleEscKeyDown = (event: KeyboardEvent): void => {
			if (event.key === 'Escape') {
				closeHandler();
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('keydown', handleEscKeyDown);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('keydown', handleEscKeyDown);
			triggerRef.current?.focus();
		};
	}, [isOpen, closeHandler]);

	if (!isOpen) {
		return null;
	}

	return (
		<div
			ref={ref}
			className='my-modal__container my-modal__container_open'
			role='dialog'
			aria-modal='true'
			aria-labelledby='modal-title'>
			<div className='my-modal__header'>
				<span id='modal-title' className='my-modal__title'>
					{title}
				</span>
				<button
					ref={closeButtonRef}
					type='button'
					className='my-modal__close-button'
					aria-label='Закрыть модальное окно'
					onClick={closeHandler}>
					<span className='my-modal__close-icon' aria-hidden='true' />
				</button>
			</div>
			<div>{body}</div>
		</div>
	);
};
