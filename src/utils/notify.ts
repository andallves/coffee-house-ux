import Swal, { SweetAlertIcon } from "sweetalert2";

const BRAND = "#99582a";

const Toast = Swal.mixin({
	toast: true,
	position: "top-end",
	showConfirmButton: false,
	timer: 3000,
	timerProgressBar: true,
	didOpen: (toast) => {
		toast.onmouseenter = Swal.stopTimer;
		toast.onmouseleave = Swal.resumeTimer;
	},
});

/** Aviso rápido no canto da tela */
export function toast(icon: SweetAlertIcon, title: string): void {
	void Toast.fire({ icon, title });
}

/** Pede confirmação e devolve true se a pessoa aceitar */
export async function confirm(title: string, text: string, confirmButtonText = "Confirmar"): Promise<boolean> {
	const { isConfirmed } = await Swal.fire({
		title,
		text,
		icon: "question",
		confirmButtonColor: BRAND,
		confirmButtonText,
		cancelButtonText: "Voltar",
		reverseButtons: true,
		showCancelButton: true,
		focusConfirm: true,
	});
	return isConfirmed;
}

export function alert(icon: SweetAlertIcon, text: string): void {
	void Swal.fire({ icon, text, confirmButtonColor: BRAND });
}
