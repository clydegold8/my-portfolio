"use client";
export default function Loader() {
    return (
        <div className="loader__triangle">
            <svg
                id="triangle"
                width="100"
                height="100"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="-3 -4 39 39"
                data-testid="triangle-svg"
                className="sc-jbAkgO eSUIeZ"
            >
                <polygon
                    fill="transparent"
                    stroke=""
                    strokeWidth="1"
                    points="16,0 32,32 0,32"
                    className="sc-dycHyt hUhbKW"
                ></polygon>
            </svg>
        </div>
    );
}
