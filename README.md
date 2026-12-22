See https://www.youtube.com/watch?v=522Ls_hLGjQ

TODO:
- GUI controls
- Fix parentheses parity. My version puts the whole expression on a
    turntable. The original has expression stationary until it hits
    the first parenthesis.
- Better validation of input string
- CSS cleanups:
    - Figure out when to not draw circles around individual letters.
    - Consider switching to canvas for the rendering, because CSS can
        have some judder and other weirdness
    - If sticking with CSS, figure out how to add a little bit of 
        padding between the circles (while still keeping them circular)
    - CSS half-rotation mode