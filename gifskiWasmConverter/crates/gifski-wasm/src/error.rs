use crate::denoise::WrongSizeError;
use quick_error::quick_error;
use std::io;
use std::num::TryFromIntError;

quick_error! {
    #[derive(Debug)]
    pub enum Error {
        Aborted {
            display("Encoding aborted")
        }
        Gifsicle {
            display("Lossy LZW compression failure")
        }
        Gif(err: gif::EncodingError) {
            display("GIF encoding error: {}", err)
        }
        NoFrames {
            display("Found no usable frames to encode")
        }
        Io(err: io::Error) {
            from()
            from(_oom: std::collections::TryReserveError) -> (io::ErrorKind::OutOfMemory.into())
            display("I/O error: {}", err)
        }
        WrongSize(msg: String) {
            display("{}", msg)
            from(e: TryFromIntError) -> (e.to_string())
            from(_e: WrongSizeError) -> ("Frame dimensions do not match".to_string())
            from(e: resize::Error) -> (e.to_string())
        }
        Quant(liq: imagequant::liq_error) {
            from()
            display("Palette quantization error: {}", liq)
        }
        Pal(gif: gif_dispose::Error) {
            from()
            display("GIF screen disposal error: {}", gif)
        }
    }
}

pub type GifResult<T, E = Error> = Result<T, E>;

impl From<gif::EncodingError> for Error {
    #[cold]
    fn from(err: gif::EncodingError) -> Self {
        match err {
            gif::EncodingError::Io(err) => err.into(),
            other => Self::Gif(other),
        }
    }
}
