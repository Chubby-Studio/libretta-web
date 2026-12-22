// The two symbols the blog needs and the app does not have: a bulb for Ideas and a head for Clear mind.
// They are drawn with the shapes of docs/marca/simbolos/generar.swift, in the repository of the app: put this
// after its functions, in place of its last part, and it prints each path at Regular.

func glass() -> CGPath {
    soft(drawn { $0.move(to: p(0, -65)); $0.addCurve(to: p(48, -18), control1: p(30, -65), control2: p(48, -46))
        $0.addCurve(to: p(23, 33), control1: p(48, 6), control2: p(27, 11)); $0.addQuadCurve(to: p(-23, 33), control: p(0, 38))
        $0.addCurve(to: p(-48, -18), control1: p(-27, 11), control2: p(-48, 6)); $0.addCurve(to: p(0, -65), control1: p(-48, -46), control2: p(-30, -65)); $0.closeSubpath() }, 7)
}
/// A bulb: the glass with the light on it, apart from its cap by the family's cut.
func bulb(_ w: Weight) -> [CGPath] {
    let light = stroke(w.cut * 1.1) { $0.move(to: p(-26, -17)); $0.addCurve(to: p(-4, -43), control1: p(-27, -32), control2: p(-19, -41)) }
    return [minus(glass(), light), soft(minus(block(0, 46, 24, 19, 0.8), grow(glass(), w.cut * 0.85)), 4.5)]
}
/// A head with room in it, higher and further back than an eye would be.
func head(_ n: CGFloat) -> CGPath {
    fillet(soft(drawn {
        $0.move(to: p(-5, -62)); $0.addCurve(to: p(43, -20), control1: p(24, -62), control2: p(42, -46))
        $0.addQuadCurve(to: p(57, 9), control: p(45, -4)); $0.addQuadCurve(to: p(45, 17), control: p(56, 16))
        $0.addCurve(to: p(21, 43), control1: p(46, 40), control2: p(41, 44)); $0.addLine(to: p(21, 61))
        $0.addQuadCurve(to: p(-35, 61), control: p(-7, 65)); $0.addCurve(to: p(-54, -13), control1: p(-33, 30), control2: p(-54, 20))
        $0.addCurve(to: p(-5, -62), control1: p(-54, -44), control2: p(-34, -62)); $0.closeSubpath() }, n), 7)
}
func mind(_ w: Weight) -> [CGPath] { scaled([minus(head(5.5), dot(-7, -18, 19))], 0.96) }
func bulbS(_ w: Weight) -> [CGPath] { scaled(bulb(w), 0.95) }

let regular = weights[1]
let all: [(String, (Weight) -> [CGPath])] = [("bulb", bulbS), ("mind", mind)]
for (n, f) in all {
    let q = weighed(f)(regular), b = q.map(\.boundingBoxOfPath).reduce(CGRect.null) { $0.union($1) }
    print(n + "\t" + q.flatMap(contours).map { svg($0, knots($0), left: b.minX) }.joined())
}
