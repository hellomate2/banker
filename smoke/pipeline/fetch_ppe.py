"""Property lines that the plain PropertyPlantAndEquipmentNet tag misses: with finance leases (many since 2019), rental property and utility plant."""
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
import fetch_frames as F
TAGS = {'PropertyPlantAndEquipmentAndFinanceLeaseRightOfUseAssetAfterAccumulatedDepreciationAndAmortization': 2018, 'RealEstateInvestmentPropertyNet': 2010, 'PublicUtilitiesPropertyPlantAndEquipmentNet': 2010}
if __name__ == '__main__':
    slow = F.throttle; F.throttle = lambda: slow(1.5); bad = []
    def one(j):
        if bad: return 'skipped'
        r = F.go(j); bad.extend([r] if str(r).startswith('blocked') else []); return r
    jobs = [('us-gaap', t, f'CY{y}Q{q}I') for t, a in TAGS.items() for y in range(a, 2027) for q in range(1, 5) if (y, q) < (2026, 4)]
    with ThreadPoolExecutor(2) as ex: print(len(jobs), Counter(ex.map(one, jobs)))
